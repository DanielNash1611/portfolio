import assert from "node:assert/strict";
import test from "node:test";
import type { DatabaseClient } from "../../lib/db";
import {
  createRoleFitAdmission,
  ROLE_FIT_CLIENT_REPORTS,
  ROLE_FIT_MAX_REPORTS,
  ROLE_FIT_MAX_MODEL_CALLS,
  ROLE_FIT_MAX_OUTPUT_TOKENS,
  ROLE_FIT_MAX_MODEL_REQUEST_BYTES,
  ROLE_FIT_MODEL,
  ROLE_FIT_WINDOW_SECONDS,
} from "../../lib/portfolio-guide/role-fit-budget";
import { roleFitModel } from "../../lib/portfolio-guide/role-fit-service";

test("role-fit reserves in a separate locked transaction before paid work", async () => {
  const statements: Array<[string, unknown[]]> = [];
  const sql = {
    transaction: (
      fn: (tx: unknown) => unknown,
      settings: { isolationLevel: string },
    ) => {
      assert.equal(settings.isolationLevel, "ReadCommitted");
      fn({ query: (q: string, args: unknown[]) => statements.push([q, args]) });
      return [[], [], [{ retry_after: 0 }]];
    },
  } as unknown as DatabaseClient;
  assert.equal(
    await createRoleFitAdmission(sql, "a test salt")("192.0.2.1"),
    0,
  );
  assert.match(statements[0][0], /pg_advisory_xact_lock/);
  assert.match(statements[2][0], /WHERE enabled AND total < \$4 AND own < \$5/);
  assert.match(String(statements[2][1][0]), /^[a-f0-9]{64}$/);
  assert.equal(statements[2][1][1], ROLE_FIT_WINDOW_SECONDS);
  assert.equal(statements[2][1][3], ROLE_FIT_MAX_REPORTS);
  assert.equal(statements[2][1][4], ROLE_FIT_CLIENT_REPORTS);
  assert.doesNotMatch(
    JSON.stringify(statements),
    /192\.0\.2\.1|product_workspace/,
  );
});

test("role-fit denies a disabled gate and rejects unverifiable admissions", async () => {
  for (const [value, expected] of [
    [-1, null],
    [42, 42],
  ] as const) {
    const client = {
      transaction: async () => [[], [], [{ retry_after: value }]],
    } as unknown as DatabaseClient;
    assert.equal(
      await createRoleFitAdmission(client, "test salt")("test"),
      expected,
    );
  }
  for (const retry_after of [undefined, -2, "0", ROLE_FIT_WINDOW_SECONDS + 1]) {
    const client = {
      transaction: async () => [[], [], [{ retry_after }]],
    } as unknown as DatabaseClient;
    await assert.rejects(createRoleFitAdmission(client, "test salt")("test"));
  }
  assert.throws(() => createRoleFitAdmission({} as DatabaseClient, ""));
});

test("model runtime limits request bytes, calls and tokens without reaching the provider", async () => {
  const bodies: Record<string, unknown>[] = [];
  const fetchMock = (async (_url: unknown, init?: RequestInit) => {
    const body = String(init?.body);
    assert.ok(
      Buffer.byteLength(body, "utf8") <= ROLE_FIT_MAX_MODEL_REQUEST_BYTES,
    );
    bodies.push(JSON.parse(body));
    return new Response(
      JSON.stringify({
        status: "completed",
        output_text: "{}",
        output: [
          { type: "message", content: [{ type: "output_text", text: "{}" }] },
        ],
      }),
      { status: 200, headers: { "content-type": "application/json" } },
    );
  }) as NonNullable<Parameters<typeof roleFitModel>[2]>;
  {
    const oversized = roleFitModel(
      "unit-test",
      AbortSignal.timeout(3_000),
      fetchMock,
    );
    await assert.rejects(
      oversized("test", "test", "🪐".repeat(15_000), {}),
      /model budget/,
    );
    assert.equal(bodies.length, 0);
    const bounded = roleFitModel(
      "unit-test",
      AbortSignal.timeout(3_000),
      fetchMock,
    );
    for (let i = 0; i < ROLE_FIT_MAX_MODEL_CALLS; i++)
      assert.deepEqual(await bounded("test", "test", "test", {}), {});
    await assert.rejects(bounded("test", "test", "test", {}), /model budget/);
    assert.equal(bodies.length, ROLE_FIT_MAX_MODEL_CALLS);
    for (const body of bodies) {
      assert.equal(body.model, ROLE_FIT_MODEL);
      assert.equal(body.max_output_tokens, ROLE_FIT_MAX_OUTPUT_TOKENS);
      assert.equal(body.service_tier, "default");
      assert.equal(body.store, false);
    }
  }
});
