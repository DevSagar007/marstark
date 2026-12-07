const { rateLimit } = require("express-rate-limit");

/** Limits form submissions per IP so the lead endpoint cannot be flooded. */
const submissionLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  handler: (req, res) =>
    res.status(429).json({
      error: { code: "TOO_MANY_REQUESTS", message: "Too many submissions, please try again later" },
    }),
});

module.exports = { submissionLimiter };
