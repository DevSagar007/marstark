// Vercel entrypoint: exports the Express app (Vercel runs it as a function).
// For local development use `npm run dev`, which starts src/server.js.
const { createApp } = require("./src/app");

module.exports = createApp();
