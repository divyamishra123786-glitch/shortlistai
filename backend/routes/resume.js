const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const { v4: uuidv4 } = require("uuid");
const pdfParse = require("pdf-parse");
const mammoth = require("mammoth");

const store = require("../store");
const { extractSkills, extractExperienceYears } = require("../utils/parser");

const router = express.Router();

const storage = multer.diskStorage({
  destination: path.join(__dirname, "../uploads"),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${uuidv4()}${ext}`);
  }
});
const upload = multer({ storage });

router.post("/", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "resume file chahiye" });

    const { name } = req.body;
    const filePath = req.file.path;
    const ext = path.extname(req.file.originalname).toLowerCase();

    let text = "";
    if (ext === ".pdf") {
      const buffer = fs.readFileSync(filePath);
      const data = await pdfParse(buffer);
      text = data.text;
    } else if (ext === ".docx") {
      const result = await mammoth.extractRawText({ path: filePath });
      text = result.value;
    } else {
      text = fs.readFileSync(filePath, "utf-8");
    }

    const candidate = {
      id: uuidv4(),
      name: name || req.file.originalname,
      fileName: req.file.originalname,
      resumeUrl: `/uploads/${req.file.filename}`,
      text,
      skills: extractSkills(text),
      experience: extractExperienceYears(text),
      uploadedAt: new Date()
    };

    store.candidates.push(candidate);
    res.status(201).json(candidate);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Resume parse karne mein error aaya" });
  }
});

router.get("/", (req, res) => {
  res.json(store.candidates);
});

router.get("/:id", (req, res) => {
  const candidate = store.candidates.find((c) => c.id === req.params.id);
  if (!candidate) return res.status(404).json({ error: "Candidate nahi mila" });
  res.json(candidate);
});

module.exports = router;