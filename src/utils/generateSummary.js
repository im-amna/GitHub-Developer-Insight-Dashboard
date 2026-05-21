const generateSummary = (repos) => {
  const languages = {};

  repos.forEach((repo) => {
    if (repo.language) {
      languages[repo.language] =
        (languages[repo.language] || 0) + 1;
    }
  });

  const topLanguage = Object.entries(languages).sort(
    (a, b) => b[1] - a[1]
  )[0]?.[0];

  return {
    expertise:
      topLanguage || "Technology Explorer",

    focus:
      repos.length > 20
        ? "Highly active open-source contributor"
        : "Growing developer portfolio",

    specialty:
      topLanguage === "JavaScript"
        ? "Frontend-focused engineer"
        : topLanguage === "Python"
        ? "Python developer"
        : topLanguage === "Java"
        ? "Backend-oriented engineer"
        : "Multi-stack developer",
  };
};

export default generateSummary;