const calculateLanguages = (repos) => {
  const languageCount = {};

  repos.forEach((repo) => {
    if (repo.language) {
      languageCount[repo.language] =
        (languageCount[repo.language] || 0) + 1;
    }
  });

  const total = Object.values(languageCount).reduce(
    (acc, value) => acc + value,
    0
  );

  return Object.entries(languageCount).map(
    ([language, count]) => ({
      name: language,
      value: Number(
        ((count / total) * 100).toFixed(1)
      ),
    })
  );
};

export default calculateLanguages;