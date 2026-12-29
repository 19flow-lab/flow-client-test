import assert from "node:assert/strict";
import { test } from "node:test";
import { totalUrl } from "../src/api.js";

test("totalUrl sends one duration", () => {
  assert.equal(totalUrl("http://api.test", ["1h"]), "http://api.test/sum?d=1h");
});
