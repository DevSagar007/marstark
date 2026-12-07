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
  if (isProduction && adminApiKey.length < 24) {
    problems.push("ADMIN_API_KEY must be at least 24 characters in production");
  }

  if (problems.length > 0) fail(problems);

  return Object.freeze({ port, clientOrigins, adminApiKey, isProduction });
}

module.exports = loadConfig();
