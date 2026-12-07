const crypto = require("crypto");

const DUPLICATE_WINDOW_MS = 24 * 60 * 60 * 1000;

/** Business rules for owner enquiries; storage is injected. */
function createLeadsService({ repository, now = () => new Date() }) {
  function makeReference(date) {
    const random = crypto.randomInt(0, 36 ** 5).toString(36).toUpperCase().padStart(5, "0");
    return `HB-${date.getFullYear()}-${random}`;
  }

  /** Owners with more units or a building get routed to the acquisitions team first. */
  function priorityFor({ propertyType, units }) {
    if (propertyType === "portfolio" || units >= 10) return "high";
    if (propertyType === "apartment-building" || units >= 3) return "medium";
    return "standard";
  }

  return {
    async submit(input) {
      const createdAt = now();
      const { website, consent, ...fields } = input; // eslint-disable-line no-unused-vars

      // Same owner submitting twice in a day: return the existing request instead of a duplicate.
      const existing = await repository.findRecentByEmail(fields.email, new Date(createdAt - DUPLICATE_WINDOW_MS));
      if (existing) return { lead: existing, duplicate: true };

      const lead = await repository.insert({
        id: crypto.randomUUID(),
        reference: makeReference(createdAt),
        ...fields,
        status: "new",
        priority: priorityFor(fields),
        consentAt: createdAt.toISOString(),
        createdAt: createdAt.toISOString(),
      });
      return { lead, duplicate: false };
    },

    async list(query) {
      return repository.list(query);
    },

    async getById(id) {
      return repository.findById(id);
    },
  };
}

module.exports = { createLeadsService };
