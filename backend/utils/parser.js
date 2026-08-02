const COMMON_SKILLS = [
  "javascript", "typescript", "react", "node.js", "node", "express",
  "python", "django", "flask", "fastapi", "java", "spring",
  "sql", "postgresql", "mysql", "mongodb", "aws", "azure", "gcp",
  "docker", "kubernetes", "git", "html", "css", "tailwind",
  "next.js", "redux", "graphql", "rest api", "machine learning",
  "nlp", "data analysis", "excel", "communication", "leadership",
  "project management", "figma", "ui/ux"
];

function extractSkills(text) {
  const lower = text.toLowerCase();
  return COMMON_SKILLS.filter((skill) => lower.includes(skill));
}

function extractExperienceYears(text) {
  const match = text.match(/(\d+)\+?\s*(?:-\s*\d+\s*)?years?/i);
  return match ? parseInt(match[1], 10) : null;
}

module.exports = { extractSkills, extractExperienceYears, COMMON_SKILLS };