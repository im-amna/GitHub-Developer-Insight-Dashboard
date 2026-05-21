import SearchBar from "../components/SearchBar";
import ProfileCard from "../components/ProfileCard";
import RepoList from "../components/RepoList";
import RecentActivity from "../components/RecentActivity";
import LanguageChart from "../components/LanguageChart";
import SummaryCard from "../components/SummaryCard";

import useGithubUser from "../hooks/useGithubUser";

import calculateLanguages from "../utils/calculateLanguages";
import generateSummary from "../utils/generateSummary";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

function Home() {
  const {
    user,
    repos,
    activity,
    loading,
    error,
    getGithubData,
  } = useGithubUser();

  const languageData = calculateLanguages(repos);

  const summary = generateSummary(repos);

  return (
    <div className="min-h-screen bg-[#0F172A] p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-2 text-white">
          Developer Insight Dashboard
        </h1>

        <p className="text-gray-300 mb-6">
          Analyze any GitHub developer profile
        </p>

        <SearchBar
          onSearch={getGithubData}
          loading={loading}
        />

        {error && (
          <ErrorMessage message={error} />
        )}

        {!user && !loading && (
         <div className="mt-24 text-center">
  <h2 className="text-2xl font-semibold mb-3">
    Search GitHub Developers
  </h2>

  <p className="text-gray-500">
    Analyze repositories, languages, activity, and developer strengths
  </p>
</div>
        )}
{loading && <LoadingSpinner />}
        {user && (
          <div className="space-y-6 mt-10">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <ProfileCard user={user} />

              <div className="lg:col-span-2">
                <SummaryCard summary={summary} />
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <LanguageChart data={languageData} />

              <div className="xl:col-span-2">
  <RepoList repos={repos} />
</div>
              <RecentActivity activity={activity} />
            </div>
          </div>
        )}
      </div>
      <footer className="mt-16 text-center text-sm text-gray-400">
  Built with React, Tailwind CSS, and GitHub API
</footer>
    </div>
    
  );
}

export default Home;