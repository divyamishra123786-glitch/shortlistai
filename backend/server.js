require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");

const jdRoutes = require("./routes/jd");
const resumeRoutes = require("./routes/resume");
const matchRoutes = require("./routes/match");
const applicationRoutes = require("./routes/applications");
const dashboardRoutes = require("./routes/dashboard");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api/jd", jdRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/api/match", matchRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.get("/", (req, res) => {
  res.send("ShortlistAI backend chal raha hai.");
});

app.listen(PORT, () => {
  console.log(`ShortlistAI backend http://localhost:${PORT} pe chal raha hai`);
});