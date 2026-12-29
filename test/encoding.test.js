import assert from "node:assert/strict";
import { test } from "node:test";
import { totalUrl } from "../src/api.js";

test("totalUrl encodes a duration", () => {
  assert.equal(totalUrl("http://api.test", ["1h&x"]), "http://api.test/sum?d=1h%26x");
});
