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

import { useState } from "react";

function Home() {
  const [darkMode, setDarkMode] = useState(true);
  const {
    user,
    repos,
    activity,
    loading,
    error,
    getGithubData,
    resetData,
  } = useGithubUser();

  const languageData = calculateLanguages(repos);

  const summary = generateSummary(repos);

  return (
    <div
  className={`min-h-screen p-6 transition-colors duration-300 ${
    darkMode
      ? "bg-[#0F172A]"
      : "bg-gray-100"
  }`}
>
      <div className="max-w-7xl mx-auto">
        <h1
  className={`text-4xl font-bold mb-2 ${
    darkMode ? "text-white" : "text-black"
  }`}
>
    Developer Insight Dashboard
        </h1>


<button
  onClick={() => setDarkMode(!darkMode)}
  className={`mb-6 px-5 py-3 rounded-2xl transition ${
    darkMode
      ? "bg-white text-black"
      : "bg-black text-white"
  }`}
>
  {darkMode ? "Light Mode" : "Dark Mode"}
</button>
      <p
  className={`mb-6 ${
    darkMode ? "text-gray-300" : "text-gray-600"
  }`}
>
          Analyze any GitHub developer profile
        </p>

        <SearchBar
          onSearch={getGithubData}
           onClear={resetData}
          loading={loading}
        />

        {error && (
          <ErrorMessage message={error} />
        )}

        {!user && !loading && (
         <div className="mt-24 text-center">
  <h2
  className={`text-2xl font-semibold mb-3 ${
    darkMode ? "text-white" : "text-black"
  }`}
>
    Search GitHub Developers
  </h2>

 <p
  className={`${
    darkMode ? "text-gray-300" : "text-gray-600"
  }`}
>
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