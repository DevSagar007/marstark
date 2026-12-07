const { HttpError } = require("../lib/http-error");

/**
 * Parses `req[source]` with a zod schema and replaces it with the parsed value,
 * so controllers only ever see clean, typed input.
 */
function validate(schema, source = "body") {
  return (req, res, next) => {
    const result = schema.safeParse(req[source] ?? {});
    if (!result.success) {
      const details = result.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      }));
      return next(HttpError.badRequest("Some fields are invalid", details));
    }
    if (source === "query") {
      // Express 5 exposes req.query as a getter, so store the parsed copy separately.
      req.validatedQuery = result.data;
    } else {
      req[source] = result.data;
    }
    next();
  };
}

module.exports = { validate };
