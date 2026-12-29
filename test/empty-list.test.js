import assert from "node:assert/strict";
import { test } from "node:test";
import { totalUrl } from "../src/api.js";

test("totalUrl without durations is the bare address", () => {
  assert.equal(totalUrl("http://api.test", []), "http://api.test/sum");
});
