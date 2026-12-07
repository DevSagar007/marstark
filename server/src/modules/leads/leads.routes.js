const { Router } = require("express");
const { validate } = require("../../middleware/validate");
const { requireApiKey } = require("../../middleware/require-api-key");
const { submissionLimiter } = require("../../middleware/rate-limit");
const { createLeadSchema, listLeadsQuerySchema } = require("./leads.schema");
const { createLeadsRepository } = require("./leads.repository");
const { createLeadsService } = require("./leads.service");
const { createLeadsController } = require("./leads.controller");

function createLeadsRouter({ repository = createLeadsRepository(), limiter = submissionLimiter } = {}) {
  const controller = createLeadsController(createLeadsService({ repository }));
  const router = Router();

  // Public: the website's lead form.
  router.post("/", limiter, validate(createLeadSchema), controller.create);

  // Internal: read-only access for the acquisitions team.
  router.get("/", requireApiKey, validate(listLeadsQuerySchema, "query"), controller.list);
  router.get("/:id", requireApiKey, controller.getById);

  return router;
}

module.exports = { createLeadsRouter };
