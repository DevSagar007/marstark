process.env.ADMIN_API_KEY = "test-admin-key-test-admin-key";

const { createApp } = require("../src/app");
const { createLeadsRepository } = require("../src/modules/leads/leads.repository");

const passThrough = (req, res, next) => next();

/** Starts the app on a random port with a fresh, empty lead store. */
async function startTestServer() {
  const repository = createLeadsRepository([]);
  const app = createApp({ leads: { repository, limiter: passThrough } });
  const server = await new Promise((resolve) => {
    const s = app.listen(0, () => resolve(s));
  });
  const base = `http://127.0.0.1:${server.address().port}`;
  return { base, repository, close: () => new Promise((resolve) => server.close(resolve)) };
}

const validLead = () => ({
  fullName: "Test Eigenaar",
  email: "Owner@Example.nl",
  phone: "+31 6 1111 2222",
  propertyType: "apartment-building",
  units: 4,
  tenancyStatus: "fully-let",
  postcode: "1012 AB",
  city: "Amsterdam",
  locale: "nl",
  consent: true,
});

module.exports = { startTestServer, validLead, ADMIN_KEY: process.env.ADMIN_API_KEY };
