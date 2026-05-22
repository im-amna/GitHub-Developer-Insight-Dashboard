const buildSearchQuery = (skills) => {
  if (!skills?.length) {
    return null;
  }

  return skills
    .slice(0, 5)
    .join(" ");
};

export default buildSearchQuery;