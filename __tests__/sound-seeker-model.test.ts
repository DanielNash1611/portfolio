import assert from "node:assert/strict";
import { test } from "node:test";
import { getSoundSeekerModel } from "../lib/sound-seeker/model";

test("Sound Seeker uses the replacement when the GPT-5 setting is missing, blank, or retired", () => {
  for (const configured of [undefined, " ", "gpt-5", " gpt-5-2025-08-07 "]) {
    const env = configured === undefined ? {} : { OPENAI_MODEL: configured };
    assert.equal(getSoundSeekerModel(env), "gpt-6.2-sol");
  }
});

test("Sound Seeker preserves other explicit model choices", () => {
  assert.equal(getSoundSeekerModel({ OPENAI_MODEL: " gpt-6.1-terra " }), "gpt-6.1-terra");
});
