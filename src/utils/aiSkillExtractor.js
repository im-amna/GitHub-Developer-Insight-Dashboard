// Stack aliases — jab user "mern" likhe toh automatically expand ho
const STACK_ALIASES = {
  "mern": ["mongodb", "express", "react", "node.js"],
  "mean": ["mongodb", "express", "angular", "node.js"],
  "lamp": ["linux", "apache", "mysql", "php"],
  "jamstack": ["javascript", "api", "git"],
  "pern": ["postgresql", "express", "react", "node.js"],
  "fullstack": ["react", "node.js", "mongodb", "postgresql"],
  "full stack": ["react", "node.js", "mongodb", "postgresql"],
  "full-stack": ["react", "node.js", "mongodb", "postgresql"],
  "frontend": ["react", "html", "css", "javascript"],
  "front-end": ["react", "html", "css", "javascript"],
  "backend": ["node.js", "express", "postgresql", "api"],
  "back-end": ["node.js", "express", "postgresql", "api"],
  "devops": ["docker", "kubernetes", "ci/cd", "aws", "linux"],
  "mobile developer": ["react native", "flutter", "android", "ios"],
  "data scientist": ["python", "r", "pandas", "tensorflow"],
  "software engineer": ["javascript", "python", "git", "api"],
  "software developer": ["javascript", "python", "git", "api"],
};

const TECH_SKILLS = [
  // Languages
  "javascript", "typescript", "python", "java", "php", "ruby", "go", "rust",
  "c++", "c#", "swift", "kotlin", "dart", "scala",

  // Frontend
  "react", "vue", "angular", "next.js", "nuxt", "svelte", "html", "css",
  "tailwind", "bootstrap", "sass", "scss", "jquery", "redux", "figma",
  "webflow", "vite",

  // Backend
  "node.js", "express", "django", "flask", "laravel", "spring", "fastapi",
  "nest.js", "graphql", "rest", "restful", "api",

  // Databases
  "mysql", "postgresql", "mongodb", "firebase", "supabase", "redis",
  "sqlite", "dynamodb", "prisma", "sequelize", "oracle",

  // DevOps & Cloud
  "aws", "azure", "gcp", "docker", "kubernetes", "ci/cd", "git", "github",
  "gitlab", "linux", "nginx", "vercel", "netlify", "apache",

  // E-commerce & CMS
  "shopify", "woocommerce", "magento", "wordpress", "strapi",

  // Mobile
  "react native", "flutter", "android", "ios", "expo",

  // Testing
  "jest", "cypress", "selenium", "playwright",

  // Data & AI
  "tensorflow", "pytorch", "pandas", "numpy", "machine learning",
  "deep learning", "data analysis",

  // Business/Other
  "agile", "scrum", "kanban", "microservices", "blockchain", "web3",
  "seo", "shopify", "stripe",
];

// Whole-word safe match — "r" won't match inside "MERN"
const matchesSkill = (text, skill) => {
  const escaped = skill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`(?<![a-z0-9])${escaped}(?![a-z0-9])`, "i");
  return regex.test(text);
};

export const aiSkillExtractor = (jobDescription) => {
  if (!jobDescription?.trim()) return [];

  const text = jobDescription.toLowerCase().trim();
  const found = new Set();

  // 1. Check stack aliases first (e.g. "mern" → adds mongodb, express, react, node)
  Object.entries(STACK_ALIASES).forEach(([alias, skills]) => {
    if (matchesSkill(text, alias)) {
      skills.forEach((s) => found.add(s));
      found.add(alias); // also keep the alias itself e.g. "mern"
    }
  });

  // 2. Match individual skills with whole-word matching
  TECH_SKILLS.forEach((skill) => {
    if (matchesSkill(text, skill)) {
      found.add(skill);
    }
  });

  // 3. Special case: "r" only if standalone (e.g. "R language", "R programming")
  if (/\br\s*(language|programming|studio|cran)\b/i.test(text)) {
    found.add("r");
  }

  return [...found];
};

export const buildSearchQuery = (skills) => {
  if (!skills || skills.length === 0) return null;

  // Prioritize specific/longer skills, skip very generic ones
  const generic = new Set(["api", "rest", "restful", "git", "agile", "scrum"]);
  const priority = skills
    .filter((s) => !generic.has(s))
    .sort((a, b) => b.length - a.length);

  const fallback = skills.filter((s) => generic.has(s));
  const final = [...priority, ...fallback];

  return final.slice(0, 5).join(" ");
};

export default aiSkillExtractor;