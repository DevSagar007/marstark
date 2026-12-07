const crypto = require("crypto");
const config = require("../config/env");
const { HttpError } = require("../lib/http-error");

function safeEqual(a, b) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && crypto.timingSafeEqual(left, right);
}

/** Guards internal endpoints with the `x-api-key` header. */
function requireApiKey(req, res, next) {
  const provided = req.get("x-api-key") || "";
  if (!config.adminApiKey || !safeEqual(provided, config.adminApiKey)) {
    return next(HttpError.unauthorized());
  }
  next();
}

module.exports = { requireApiKey };
