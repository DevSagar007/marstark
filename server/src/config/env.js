const dotenv = require("dotenv");

dotenv.config({ quiet: true });

/** Prints only variable names, never values, then stops the process. */
function fail(problems) {
  console.error("Invalid environment configuration:");
  for (const problem of problems) console.error(`  - ${problem}`);
  console.error("See .env.example for the expected variables.");
  process.exit(1);
}

function loadConfig(env = process.env) {
  const problems = [];

  const port = Number(env.PORT || 4000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    problems.push("PORT must be an integer between 1 and 65535");
  }

  const clientOrigins = (env.CLIENT_ORIGIN || "http://localhost:3000")
    .split(",")
    .map((origin) => origin.trim().replace(/\/$/, ""))
    .filter(Boolean);

  const adminApiKey = (env.ADMIN_API_KEY || "").trim();
  const isProduction = env.NODE_ENV === "production";
  // A weak or missing key must not take the public lead form down with it:
  // the admin endpoints stay locked instead (require-api-key rejects every request).
  const adminKeyUsable = !isProduction || adminApiKey.length >= 24;
  if (!adminKeyUsable) {
    console.warn("ADMIN_API_KEY is missing or shorter than 24 characters; admin endpoints are disabled.");
  }

  if (problems.length > 0) fail(problems);

  return Object.freeze({ port, clientOrigins, adminApiKey: adminKeyUsable ? adminApiKey : "", isProduction });
}

module.exports = loadConfig();
