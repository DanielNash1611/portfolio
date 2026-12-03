import type { CopilotResponse, GuidePersistenceStatus } from "./types";

export const GUIDE_STREAM_TYPE = "application/x-ndjson";
export type GuideTurnResult = Partial<CopilotResponse> & {
  error?: string;
  turnId?: string;
  persistenceStatus?: GuidePersistenceStatus;
  persistenceWarning?: string;
};
type StreamEvent =
  | { type: "first"; result: GuideTurnResult }
  | { type: "complete"; result: GuideTurnResult };

/** The stream belongs to one admitted turn, with one persistence result. */
export function createGuideStream(
  signal: AbortSignal,
  run: (
    first: (result: GuideTurnResult) => void,
    signal: AbortSignal,
  ) => Promise<GuideTurnResult>,
) {
  const cancelled = new AbortController();
  const active = AbortSignal.any([signal, cancelled.signal]);
  const encoder = new TextEncoder();
  let closed = false;
  return new ReadableStream<Uint8Array>({
    async start(controller) {
      function emit(event: StreamEvent) {
        if (!closed && !active.aborted) controller.enqueue(encoder.encode(JSON.stringify(event) + "\n"));
      }
      try {
        const result = await run((first) => emit({ type: "first", result: first }), active);
        emit({ type: "complete", result });
      } catch {
        emit({ type: "complete", result: { error: "The Guide could not finish this turn." } });
      } finally {
        if (!closed) {
          closed = true;
          controller.close();
        }
      }
    },
    cancel() {
      closed = true;
      cancelled.abort();
    },
  });
}

export async function readGuideTurn(
  response: Response,
  onFirst: (result: GuideTurnResult) => void,
): Promise<GuideTurnResult> {
  if (!response.headers.get("content-type")?.includes(GUIDE_STREAM_TYPE))
    return response.json();
  if (!response.body) throw new Error("The Guide returned an empty response.");
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let firstSeen = false;
  try {
    for (;;) {
      const { value, done } = await reader.read();
      buffer += decoder.decode(value, { stream: !done });
      let newline: number;
      while ((newline = buffer.indexOf("\n")) !== -1) {
        const line = buffer.slice(0, newline);
        buffer = buffer.slice(newline + 1);
        if (!line) continue;
        const event = JSON.parse(line) as StreamEvent;
        if (event.type === "first" && !firstSeen) {
          firstSeen = true;
          onFirst(event.result);
        } else if (event.type === "complete") return event.result;
      }
      if (done) throw new Error("The Guide connection ended before the turn finished.");
    }
  } finally {
    await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}
