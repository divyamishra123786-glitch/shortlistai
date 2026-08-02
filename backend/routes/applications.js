const express = require("express");
const store = require("../store");

const router = express.Router();

router.patch("/:id/status", (req, res) => {
  const { status } = req.body;
  const validStatuses = ["Applied", "Screened", "Interview", "Selected", "Rejected"];

  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: `Status "${status}" valid nahi hai` });
  }

  const application = store.applications.find((a) => a.id === req.params.id);
  if (!application) return res.status(404).json({ error: "Application nahi mili" });

  application.status = status;
  res.json(application);
});

router.patch("/:id", (req, res) => {
  const { notes, favorite } = req.body;
  const application = store.applications.find((a) => a.id === req.params.id);
  if (!application) return res.status(404).json({ error: "Application nahi mili" });

  if (notes !== undefined) application.notes = notes;
  if (favorite !== undefined) application.favorite = favorite;
  res.json(application);
});

router.get("/", (req, res) => {
  res.json(store.applications);
});

module.exports = router;