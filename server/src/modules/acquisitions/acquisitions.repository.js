const seed = require("../../data/acquisitions.json");

/** Read-only store of completed purchases (test data). */
function createAcquisitionsRepository(initial = seed) {
  const items = initial.map((item) => ({ ...item }));
  return {
    async list() {
      return items.map((item) => ({ ...item })).sort((a, b) => b.closedAt.localeCompare(a.closedAt));
    },
  };
}

module.exports = { createAcquisitionsRepository };
