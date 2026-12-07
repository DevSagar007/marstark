const { HttpError } = require("../../lib/http-error");

/** Thin HTTP layer: maps requests to service calls and shapes responses. */
function createLeadsController(service) {
  return {
    async create(req, res) {
      const { lead, duplicate } = await service.submit(req.body);
      res.status(duplicate ? 200 : 201).json({
        data: { reference: lead.reference, createdAt: lead.createdAt, duplicate },
      });
    },

    async list(req, res) {
      const { status, limit, page } = req.validatedQuery;
      const { items, total } = await service.list({ status, limit, page });
      res.json({ data: items, meta: { total, page, limit, pages: Math.ceil(total / limit) } });
    },

    async getById(req, res) {
      const lead = await service.getById(req.params.id);
      if (!lead) throw HttpError.notFound("Lead");
      res.json({ data: lead });
    },
  };
}

module.exports = { createLeadsController };
