const express = require("express");
const { v4: uuidv4 } = require("uuid");
const store = require("../store");

const router = express.Router();

function getOrCreateApplication(jobId, candidateId) {
  let application = store.applications.find(
    (a) => a.jobId === jobId && a.candidateId === candidateId
  );
  if (!application) {
    application = {
      id: uuidv4(),
      jobId,
      candidateId,
      status: "Applied",
      createdAt: new Date()
    };
    store.applications.push(application);
  }
  return application;
}

router.get("/:jobId", (req, res) => {
  const job = store.jobs.find((j) => j.id === req.params.jobId);
  if (!job) return res.status(404).json({ error: "Job description not found" });

  const results = store.candidates.map((candidate) => {
    const matchedSkills = job.skills.filter((s) => candidate.skills.includes(s));
    const missingSkills = job.skills.filter((s) => !candidate.skills.includes(s));

    const skillScore = job.skills.length
      ? (matchedSkills.length / job.skills.length) * 80
      : 0;

    let experienceScore = 0;
    const reasons = [];

    if (matchedSkills.length > 0) {
      reasons.push(`These skills match: ${matchedSkills.join(", ")}`);
    }
    if (missingSkills.length > 0) {
      reasons.push(`These required skills were not found in the resume: ${missingSkills.join(", ")}`);
    }

    if (job.experience && candidate.experience) {
      if (candidate.experience >= job.experience) {
        experienceScore = 20;
        reasons.push(`Meets the experience requirement (${job.experience}+ years) — candidate has ${candidate.experience} years`);
      } else {
        experienceScore = (candidate.experience / job.experience) * 20;
        reasons.push(`Experience is a bit below requirement — JD wants ${job.experience}+ years, candidate has ${candidate.experience} years`);
      }
    } else {
      experienceScore = 10;
      reasons.push("Experience not clearly mentioned in the resume — please verify manually");
    }

    const totalScore = Math.round(Math.min(skillScore + experienceScore, 100));
    const application = getOrCreateApplication(job.id, candidate.id);

    return {
      applicationId: application.id,
      candidateId: candidate.id,
      candidateName: candidate.name,
      resumeUrl: candidate.resumeUrl,
      score: totalScore,
      matchedSkills,
      missingSkills,
      reasons,
      status: application.status,
      notes: application.notes || "",
      favorite: application.favorite || false,
      source: "keyword"
    };
  });

  results.sort((a, b) => b.score - a.score);
  res.json({ job: job.title, results });
});

router.post("/:jobId/ai", async (req, res) => {
  const job = store.jobs.find((j) => j.id === req.params.jobId);
  if (!job) return res.status(404).json({ error: "Job description not found" });

  if (!process.env.ANTHROPIC_API_KEY) {
    return res.status(400).json({
      error: "ANTHROPIC_API_KEY is not set. Add your Anthropic API key to backend/.env"
    });
  }

  if (store.candidates.length === 0) {
    return res.json({ job: job.title, results: [] });
  }

  try {
    const results = await Promise.all(
      store.candidates.map(async (candidate) => {
        const prompt = `Tum ek recruitment assistant ho. Neeche job description aur candidate ka resume diya gaya hai.

Job description:
${job.rawText}

Candidate resume:
${candidate.text}

Give this candidate a match score out of 0-100 against the job, and 2-3 short reasons (in English) explaining whether the candidate is suitable. Reply only in this JSON format, nothing else:
{"score": <number>, "reasons": ["reason 1", "reason 2"]}`;

        const response = await fetch("https://api.anthropic.com/v1/messages", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": process.env.ANTHROPIC_API_KEY,
            "anthropic-version": "2023-06-01"
          },
          body: JSON.stringify({
            model: "claude-sonnet-5",
            max_tokens: 300,
            messages: [{ role: "user", content: prompt }]
          })
        });

        const data = await response.json();
        console.log("Claude API response:", JSON.stringify(data));
        const rawText = data?.content?.[0]?.text || "{}";
        const cleaned = rawText.replace(/```json|```/g, "").trim();

        let parsed;
        try {
          parsed = JSON.parse(cleaned);
        } catch {
          parsed = { score: 0, reasons: ["Could not parse the AI response"] };
        }

        const application = getOrCreateApplication(job.id, candidate.id);

        return {
          applicationId: application.id,
          candidateId: candidate.id,
          candidateName: candidate.name,
          resumeUrl: candidate.resumeUrl,
          score: parsed.score || 0,
          matchedSkills: [],
          missingSkills: [],
          reasons: parsed.reasons || [],
          status: application.status,
          notes: application.notes || "",
          favorite: application.favorite || false,
          source: "ai"
        };
      })
    );

    results.sort((a, b) => b.score - a.score);
    res.json({ job: job.title, results });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong with AI matching. Please check the API key." });
  }
});

module.exports = router;