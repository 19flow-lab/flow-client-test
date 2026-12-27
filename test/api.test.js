import assert from "node:assert/strict";
import { once } from "node:events";
import { test } from "node:test";
import { createApi } from "../scripts/fake-api.mjs";
import { fetchTotal, totalUrl } from "../src/api.js";

test("totalUrl sends each duration", () => {
  assert.equal(totalUrl("http://api.test", ["1h", "30m"]), "http://api.test/total?duration=1h&duration=30m");
});

test("fetchTotal gives the API's text, and throws its message when it refuses", async (t) => {
  const api = createApi().listen(0, "127.0.0.1");
  t.after(() => api.close());
  await once(api, "listening");
  const base = `http://127.0.0.1:${api.address().port}`;
  assert.equal(await fetchTotal(base, ["1h", "30m"]), "Total: 1h 30m");
  await assert.rejects(fetchTotal(base, ["x"]), { message: 'The API answered 400: Not a duration: "x"' });
});
