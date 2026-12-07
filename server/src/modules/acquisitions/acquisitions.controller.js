function createAcquisitionsController(service) {
  return {
    async recent(req, res) {
      res.json({ data: await service.recent(req.validatedQuery.limit) });
    },
    async stats(req, res) {
      res.json({ data: await service.stats() });
    },
  };
}

module.exports = { createAcquisitionsController };
