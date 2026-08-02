const express = require("express");
const store = require("../store");

const router = express.Router();

router.get("/", (req, res) => {
  const statusCounts = { Applied: 0, Screened: 0, Interview: 0, Selected: 0, Rejected: 0 };
  store.applications.forEach((a) => {
    if (statusCounts[a.status] !== undefined) statusCounts[a.status]++;
  });

  res.json({
    totalJobs: store.jobs.length,
    totalCandidates: store.candidates.length,
    totalApplications: store.applications.length,
    statusCounts
  });
});

module.exports = router;