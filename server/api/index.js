// Vercel serverless entry: every request is routed here by vercel.json.
const { createApp } = require("../src/app");

module.exports = createApp();
