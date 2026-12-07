/** Error that carries an HTTP status and a stable machine-readable code. */
class HttpError extends Error {
  constructor(status, code, message, details) {
    super(message);
    this.status = status;
    this.code = code;
    this.details = details;
  }

  static badRequest(message, details) {
    return new HttpError(400, "VALIDATION_FAILED", message, details);
  }

  static unauthorized() {
    return new HttpError(401, "UNAUTHORIZED", "A valid API key is required");
  }

  static notFound(what) {
    return new HttpError(404, "NOT_FOUND", `${what} not found`);
  }
}

module.exports = { HttpError };
