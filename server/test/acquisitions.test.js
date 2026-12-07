const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { startTestServer } = require("./helpers");

let ctx;
before(async () => (ctx = await startTestServer()));
after(() => ctx.close());

test("lists recent acquisitions, newest first", async () => {
  const { data } = await (await fetch(`${ctx.base}/api/v1/acquisitions?limit=3`)).json();
  assert.equal(data.length, 3);
  assert.ok(data[0].closedAt >= data[1].closedAt);
});

test("returns derived stats", async () => {
  const { data } = await (await fetch(`${ctx.base}/api/v1/acquisitions/stats`)).json();
  assert.equal(data.deals, 6);
  assert.ok(data.units > 0 && data.averageDaysToClose > 0);
});

test("unknown routes return a JSON 404", async () => {
  const res = await fetch(`${ctx.base}/nope`);
  assert.equal(res.status, 404);
  assert.equal((await res.json()).error.code, "NOT_FOUND");
});
