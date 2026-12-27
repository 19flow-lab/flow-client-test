import http from "node:http";

/** Stands in for flow-gate-test's API: `/total` with `d` or `duration`, and one known answer. */
export function createApi() {
  return http.createServer((request, response) => {
    const { pathname, searchParams } = new URL(request.url, "http://127.0.0.1");
    const list = [...searchParams.getAll("d"), ...searchParams.getAll("duration")];
    if (pathname !== "/total") return response.writeHead(404).end("Not found");
    if (list.join() !== "1h,30m") return response.writeHead(400).end(`Not a duration: ${JSON.stringify(list.join())}`);
    response.end("Total: 1h 30m");
  });
}
