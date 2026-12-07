function createAcquisitionsService({ repository }) {
  return {
    async recent(limit) {
      return (await repository.list()).slice(0, limit);
    },

    /** Headline figures shown on the website, derived from the deals themselves. */
    async stats() {
      const items = await repository.list();
      const units = items.reduce((sum, item) => sum + item.units, 0);
      const avgDays = items.length ? Math.round(items.reduce((sum, item) => sum + item.daysToClose, 0) / items.length) : 0;
      return { deals: items.length, units, averageDaysToClose: avgDays, cities: new Set(items.map((item) => item.city)).size };
    },
  };
}

module.exports = { createAcquisitionsService };
