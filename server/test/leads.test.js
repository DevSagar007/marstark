const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { startTestServer, validLead, ADMIN_KEY } = require("./helpers");

let ctx;
before(async () => (ctx = await startTestServer()));
after(() => ctx.close());

const post = (body) =>
  fetch(`${ctx.base}/api/v1/leads`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

test("creates a lead and returns a reference", async () => {
  const res = await post(validLead());
  assert.equal(res.status, 201);
  const { data } = await res.json();
  assert.match(data.reference, /^HB-\d{4}-[A-Z0-9]{5}$/);
  assert.equal(data.duplicate, false);

  const stored = (await ctx.repository.list({ limit: 10, page: 1 })).items[0];
  assert.equal(stored.email, "owner@example.nl", "email is normalised");
  assert.equal(stored.priority, "medium");
  assert.equal(stored.website, undefined, "honeypot is not stored");
});

test("returns the existing reference for a repeat submission", async () => {
  const lead = { ...validLead(), email: "repeat@example.nl" };
  const first = await (await post(lead)).json();
  const second = await post(lead);
  assert.equal(second.status, 200);
  assert.equal((await second.json()).data.reference, first.data.reference);
});

test("rejects invalid input with field details", async () => {
  const res = await post({ ...validLead(), email: "nope", postcode: "ABC", consent: false });
  assert.equal(res.status, 400);
  const { error } = await res.json();
  assert.equal(error.code, "VALIDATION_FAILED");
  const fields = error.details.map((d) => d.field).sort();
  assert.deepEqual(fields, ["consent", "email", "postcode"]);
});

test("rejects bots that fill the honeypot", async () => {
  const res = await post({ ...validLead(), email: "bot@example.nl", website: "http://spam" });
  assert.equal(res.status, 400);
});

test("accepts a German postcode", async () => {
  const res = await post({ ...validLead(), email: "de@example.de", postcode: "40213", city: "Düsseldorf" });
  assert.equal(res.status, 201);
});

test("lead list requires the API key", async () => {
  assert.equal((await fetch(`${ctx.base}/api/v1/leads`)).status, 401);
  const res = await fetch(`${ctx.base}/api/v1/leads?limit=2`, { headers: { "x-api-key": ADMIN_KEY } });
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.data.length, 2);
  assert.equal(body.meta.limit, 2);
});
