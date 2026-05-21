import { useState } from "react";
import { FiStar, FiGitBranch, FiClock } from "react-icons/fi";

function RepoList({ repos }) {
  const [sortType, setSortType] = useState("stars");

  const sortedRepos = [...repos].sort((a, b) => {
    if (sortType === "stars") {
      return b.stargazers_count - a.stargazers_count;
    }

    if (sortType === "recent") {
      return (
        new Date(b.updated_at) - new Date(a.updated_at)
      );
    }

    return a.name.localeCompare(b.name);
  });

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">
          Repositories
        </h2>

        <div className="flex gap-2">
          <button
            onClick={() => setSortType("stars")}
            className="border rounded-lg px-3 py-2 text-sm"
          >
            Stars
          </button>

          <button
            onClick={() => setSortType("recent")}
            className="border rounded-lg px-3 py-2 text-sm"
          >
            Recent
          </button>

          <button
            onClick={() => setSortType("name")}
            className="border rounded-lg px-3 py-2 text-sm"
          >
            A-Z
          </button>
        </div>
      </div>

      {repos.length === 0 && (
  <p className="text-gray-500">
    No repositories available
  </p>
)}

      <div className="space-y-5">
        {sortedRepos.slice(0, 10).map((repo) => (
          <div
            key={repo.id}
            className="border-b pb-4 hover:bg-gray-50 p-3 rounded-xl transition"
          >
            <a
              href={repo.html_url}
              target="_blank"
              className="text-blue-600 font-semibold hover:underline"
            >
              {repo.name}
            </a>

            {repo.description && (
              <p className="text-gray-600 text-sm mt-1">
                {repo.description}
              </p>
            )}

            <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-500">
              <div className="flex items-center gap-1">
                <FiStar />
                {repo.stargazers_count}
              </div>

              <div className="flex items-center gap-1">
                <FiGitBranch />
                {repo.forks_count}
              </div>

              <div className="flex items-center gap-1">
                <FiClock />
                {new Date(
                  repo.updated_at
                ).toLocaleDateString()}
              </div>

              {repo.language && (
                <div>{repo.language}</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RepoList;