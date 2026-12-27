import http from "node:http";
import { fetchTotal } from "./api.js";

/** `root` is the checkout the server runs from; `api` is the API's address. */
export function createServer(root, api) {
  return http.createServer(async (request, response) => {
    const url = new URL(request.url, "http://127.0.0.1");
    if (url.pathname === "/health") return response.end(JSON.stringify({ root, pid: process.pid }));
    if (url.pathname !== "/") return response.writeHead(404).end("Not found");
    try {
      response.end(await fetchTotal(api, url.searchParams.getAll("duration")));
    } catch (error) {
      response.writeHead(502).end(error.message);
    }
  });
}

if (process.argv[1] === import.meta.filename) {
  const { createApi } = await import("../scripts/fake-api.mjs");
  const api = createApi().listen(0, "127.0.0.1", () => {
    const base = process.env.API_URL ?? `http://127.0.0.1:${api.address().port}`;
    createServer(process.cwd(), base).listen(4174, "127.0.0.1");
  });
}
