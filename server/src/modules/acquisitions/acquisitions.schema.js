const { z } = require("zod");

const recentQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(24).default(6),
});

module.exports = { recentQuerySchema };
