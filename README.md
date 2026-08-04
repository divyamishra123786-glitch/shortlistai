# ShortlistAI — AI-Powered Recruiter Dashboard

**Right candidates, faster — with reasons you can trust.**

ShortlistAI is a full-stack recruiter dashboard that automates resume screening. Recruiters can post a job description, upload candidate resumes, and get an instant, ranked shortlist — either through keyword-based matching or Claude AI-powered evaluation — along with clear reasoning for every score.

🔗 **Live Demo:** [https://shortlistai-vfh8.vercel.app](https://shortlistai-vfh8.vercel.app)
🔗 **Backend API:** [https://shortlistai-28wo.onrender.com](https://shortlistai-28wo.onrender.com)

> Note: the backend is hosted on Render's free tier, which sleeps after periods of inactivity. The first request after a period of inactivity may take 20–30 seconds while it wakes up.

---

## ✨ Features

- **Job Description Management** — create job postings with automatic skill and experience extraction
- **Resume Upload & Parsing** — supports PDF, DOCX, and TXT resumes; extracts skills and years of experience
- **Two Matching Modes**
  - **Keyword Matching** — scores candidates based on skill overlap and experience fit
  - **Claude AI Matching** — sends resume + job description to Claude for contextual scoring and reasoning
- **Candidate Detail View** — a full profile modal per candidate with score, AI analysis, resume preview, and notes
- **Skill Comparison** — matched vs. missing skills shown clearly for every candidate
- **AI Analysis Card** — Strengths, Weaknesses, and a Recommendation (Recommended for Interview / Needs Review / Not a Strong Match)
- **Recruiter Status Workflow** — Applied → Screened → Interview → Selected / Rejected
- **Recruiter Notes & Favorites** — leave notes on a candidate and star top picks
- **Search, Filter & Sort** — quickly find candidates by name, sort by score or name
- **Dashboard Analytics** — live stats and a status-distribution chart
- **CSV Export** — download the current shortlist as a CSV file
- **Resume Preview** — view the original uploaded resume in-browser

---

## 🛠️ Tech Stack

**Frontend:** HTML, CSS, JavaScript, Chart.js
**Backend:** Node.js, Express.js
**File Handling:** Multer, pdf-parse, mammoth (DOCX parsing)
**AI:** Anthropic Claude API
**Deployment:** Vercel (frontend), Render (backend)

---

## 📁 Folder Structure

```
shortlistai/
├── frontend/
│   └── index.html          # Single-page recruiter dashboard UI
├── backend/
│   ├── server.js            # Express app entry point
│   ├── store.js              # In-memory data store
│   ├── routes/
│   │   ├── jd.js              # Job description routes
│   │   ├── resume.js          # Resume upload & parsing routes
│   │   ├── match.js           # Keyword & AI matching routes
│   │   ├── applications.js    # Status, notes, favorites
│   │   └── dashboard.js       # Aggregate stats
│   ├── utils/
│   │   └── parser.js          # Skill & experience extraction logic
│   └── uploads/              # Uploaded resume files
└── README.md
```

---

## 🔭 Future Scope

- Persistent storage with MongoDB Atlas (currently data is in-memory and resets on server restart)
- Multiple job roles with per-role candidate pipelines
- Email notifications / interview invites to candidates
- AI-generated interview questions per candidate
- Duplicate resume detection
- Dark mode

---

## 📸 Screenshots

**Dashboard & Analytics**
![Dashboard](./screenshots/dashboard.png)

**Ranked Shortlist — Search, Sort & Export**
![Ranked Shortlist](./screenshots/ranked-shortlist.png)

**Candidate Detail — AI Analysis**
![Candidate Detail Modal](./screenshots/candidate-detail-modal.png)

---

Built as a portfolio project to explore full-stack development with AI-assisted candidate screening.
