const rankCandidates = (repositories, skills) => {
  if (!repositories?.length || !skills?.length) return [];

  const scored = repositories.map((repo) => {
    let score = 0;
    const matchedSkills = [];

    const repoName = (repo.name || "").toLowerCase();
    const repoDesc = (repo.description || "").toLowerCase();
    const repoLang = (repo.language || "").toLowerCase();
    const repoTopics = (repo.topics || []).map((t) => t.toLowerCase());

    skills.forEach((skill) => {
      const s = skill.toLowerCase();
      let skillScore = 0;

      if (repoTopics.includes(s)) skillScore += 30;        // Topics = most reliable
      if (repoLang === s) skillScore += 25;                 // Exact language match
      if (repoName.includes(s)) skillScore += 15;           // Name mention
      if (repoDesc.includes(s)) skillScore += 10;           // Description mention

      if (skillScore > 0) {
        score += skillScore;
        matchedSkills.push(skill);
      }
    });

    // Bonus points for repo quality signals
    const stars = repo.stargazers_count || 0;
    const forks = repo.forks_count || 0;

    if (stars >= 1000) score += 20;
    else if (stars >= 100) score += 12;
    else if (stars >= 10) score += 5;

    if (forks >= 100) score += 10;
    else if (forks >= 10) score += 5;

    // Normalize: max possible = (30+25+15+10) * skills.length + 30
    const maxPossible = 80 * skills.length + 30;
    const normalizedScore = Math.round(Math.min((score / maxPossible) * 100, 99));

    // Minimum 5% if matched at least 1 skill, else 0
    const finalScore = matchedSkills.length > 0 ? Math.max(normalizedScore, 5) : 0;

    return {
      repo,
      owner: repo.owner,
      score: finalScore,
      matchedSkills: [...new Set(matchedSkills)],
    };
  });

  // Sort by score descending, filter out 0-score results
  return scored
    .filter((c) => c.score > 0)
    .sort((a, b) => b.score - a.score);
};

export default rankCandidates;