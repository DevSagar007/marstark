const { Router } = require("express");
const { createLeadsRouter } = require("./leads/leads.routes");
const { createAcquisitionsRouter } = require("./acquisitions/acquisitions.routes");

/** Mounts every domain module under /api/v1. Options let tests inject fakes. */
function createApiRouter(options = {}) {
  const router = Router();
  router.use("/leads", createLeadsRouter(options.leads));
  router.use("/acquisitions", createAcquisitionsRouter(options.acquisitions));
  return router;
}

module.exports = { createApiRouter };
