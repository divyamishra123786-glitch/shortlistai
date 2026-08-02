// Simple in-memory store (demo ke liye). Real project mein isse MongoDB/PostgreSQL se replace karo.
const store = {
  jobs: [],
  candidates: [],
  applications: []
};

module.exports = store;