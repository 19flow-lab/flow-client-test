# flow-client-test

A throwaway repo: the client of the API in `19flow-lab/flow-gate-test`, for trying changes that span two repos. `src/api.js` calls the API, `src/server.js` shows its answer on a page, and `test/` has the tests. Run `npm test`. No dependencies. See `CODING_STANDARDS.md`.

## QA

`node scripts/qa-up.mjs` starts the app on http://127.0.0.1:4174 with a stand-in of the API (`scripts/fake-api.mjs`), `node scripts/qa.mjs` checks it, `node scripts/qa-down.mjs` stops it. `API_URL` points it at a real API. `GET /?duration=1h&duration=30m` answers `Total: 1h 30m`. No users and no test data.
