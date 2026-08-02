const express = require("express");
const { v4: uuidv4 } = require("uuid");
const store = require("../store");
const { extractSkills, extractExperienceYears } = require("../utils/parser");

const router = express.Router();

router.post("/", (req, res) => {
  const { title, rawText } = req.body;

  if (!title || !rawText) {
    return res.status(400).json({ error: "title aur rawText dono chahiye" });
  }

  const job = {
    id: uuidv4(),
    title,
    rawText,
    skills: extractSkills(rawText),
    experience: extractExperienceYears(rawText),
    createdAt: new Date()
  };

  store.jobs.push(job);
  res.status(201).json(job);
});

router.get("/", (req, res) => {
  res.json(store.jobs);
});

router.get("/:id", (req, res) => {
  const job = store.jobs.find((j) => j.id === req.params.id);
  if (!job) return res.status(404).json({ error: "JD nahi mili" });
  res.json(job);
});

module.exports = router;