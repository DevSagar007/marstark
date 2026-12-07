const { Router } = require("express");
const { validate } = require("../../middleware/validate");
const { recentQuerySchema } = require("./acquisitions.schema");
const { createAcquisitionsRepository } = require("./acquisitions.repository");
const { createAcquisitionsService } = require("./acquisitions.service");
const { createAcquisitionsController } = require("./acquisitions.controller");

function createAcquisitionsRouter({ repository = createAcquisitionsRepository() } = {}) {
  const controller = createAcquisitionsController(createAcquisitionsService({ repository }));
  const router = Router();

  router.get("/", validate(recentQuerySchema, "query"), controller.recent);
  router.get("/stats", controller.stats);

  return router;
}

module.exports = { createAcquisitionsRouter };
