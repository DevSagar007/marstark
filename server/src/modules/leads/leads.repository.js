const seed = require("../../data/leads.seed.json");

/**
 * In-memory lead store seeded with test data. It keeps the same async
 * interface a database repository would have, so a MongoDB or Postgres
 * version can replace it without touching the service.
 */
function createLeadsRepository(initial = seed) {
  const leads = initial.map((lead) => ({ ...lead }));

  return {
    async insert(lead) {
      leads.push({ ...lead });
      return { ...lead };
    },

    async findById(id) {
      const lead = leads.find((item) => item.id === id);
      return lead ? { ...lead } : null;
    },

    async findRecentByEmail(email, since) {
      const lead = leads.find((item) => item.email === email && new Date(item.createdAt) >= since);
      return lead ? { ...lead } : null;
    },

    async list({ status, limit, page }) {
      const filtered = leads
        .filter((item) => !status || item.status === status)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      const start = (page - 1) * limit;
      return { items: filtered.slice(start, start + limit).map((item) => ({ ...item })), total: filtered.length };
    },

    async count() {
      return leads.length;
    },
  };
}

module.exports = { createLeadsRepository };
