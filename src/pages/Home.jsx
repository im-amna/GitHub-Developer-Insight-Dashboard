import { useState } from "react";
import JobDescriptionInput from "../components/JobDescriptionInput";
import TalentResults from "../components/TalentResults";


import buildSearchQuery from "../utils/buildSearchQuery";
import rankCandidates from "../utils/rankCandidates";

import { searchRepositories } from "../api/github";
import aiSkillExtractor from "../utils/aiSkillExtractor";

function Home() {
  const [skills, setSkills] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [error, setError] = useState("");

  const handleReset = () => {
    setSkills([]);
    setCandidates([]);
    setError("");
  };

  const handleJobAnalysis = async (jobDescription) => {
    try {
      setLoading(true);
      setError("");
      setCandidates([]);

      const extractedSkills =
  await aiSkillExtractor(jobDescription);

      setSkills(extractedSkills);

      const query =
        buildSearchQuery(extractedSkills);

      const repositories =
        await searchRepositories(query);

      const rankedCandidates =
        rankCandidates(
          repositories,
          extractedSkills
        );

      rankedCandidates.sort(
        (a, b) => b.score - a.score
      );

      setCandidates(rankedCandidates);
    } catch (err) {
      console.error(err);
      setError(
        "Failed to fetch GitHub developers."
      );
    } finally {
      setLoading(false);
    }
  };

  const hasResults =
    candidates.length > 0 ||
    skills.length > 0 ||
    error;

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode
          ? "bg-[#0B1120] text-white"
          : "bg-[#F8FAFC] text-[#0F172A]"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* Header */}
        <header className="flex items-center justify-between mb-14">
          <div className="flex items-center gap-4">
            {hasResults && (
              <button
                onClick={handleReset}
                className={`px-4 py-2 rounded-xl border text-sm transition ${
                  darkMode
                    ? "border-white/10 bg-white/5 hover:bg-white/10 text-white"
                    : "border-slate-200 bg-white hover:bg-slate-100 text-slate-700"
                }`}
              >
                Back
              </button>
            )}

            <div>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center">
                  <svg
                    width="17"
                    height="17"
                    fill="white"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.647.35-1.087.636-1.337-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844a9.59 9.59 0 012.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.744 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                  </svg>
                </div>

                <div>
                  <h1 className="text-2xl font-bold tracking-tight">
                    TalentScan
                  </h1>

                  <p
                    className={`text-sm ${
                      darkMode
                        ? "text-white/50"
                        : "text-slate-500"
                    }`}
                  >
                    GitHub talent intelligence
                  </p>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() =>
              setDarkMode(!darkMode)
            }
            className={`px-4 py-2 rounded-xl border text-sm transition ${
              darkMode
                ? "border-white/10 bg-white/5 hover:bg-white/10"
                : "border-slate-200 bg-white hover:bg-slate-100"
            }`}
          >
            {darkMode
              ? "Light Mode"
              : "Dark Mode"}
          </button>
        </header>

        {/* Hero */}
        {!hasResults && !loading && (
          <div className="max-w-3xl mx-auto text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
              Find top GitHub developers
            </h2>

            <p
              className={`mt-5 text-lg ${
                darkMode
                  ? "text-white/60"
                  : "text-slate-600"
              }`}
            >
              Paste a job description and
              discover developers whose
              repositories match your
              required skills.
            </p>
          </div>
        )}

        {/* Input */}
        <JobDescriptionInput
          onAnalyze={handleJobAnalysis}
          loading={loading}
          darkMode={darkMode}
        />

        {/* Error */}
        {error && (
          <div className="mt-6 p-4 rounded-2xl bg-red-100 text-red-600 border border-red-200">
            {error}
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="mt-16 flex flex-col items-center">
            <div className="w-12 h-12 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />

            <p
              className={`mt-5 ${
                darkMode
                  ? "text-white/60"
                  : "text-slate-600"
              }`}
            >
              Searching GitHub developers...
            </p>
          </div>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <div className="mt-10">
            <p
              className={`text-sm font-medium mb-3 ${
                darkMode
                  ? "text-white/50"
                  : "text-slate-500"
              }`}
            >
              Extracted Skills
            </p>

            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium ${
                    darkMode
                      ? "bg-[#111827] border border-white/10 text-white"
                      : "bg-white border border-slate-200 text-slate-700"
                  }`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Results */}
        {candidates.length > 0 && (
          <TalentResults
            candidates={candidates}
            darkMode={darkMode}
          />
        )}

        <footer
          className={`mt-20 text-center text-sm ${
            darkMode
              ? "text-white/30"
              : "text-slate-400"
          }`}
        >
          Built with React, Tailwind CSS,
          and GitHub API
        </footer>
      </div>
    </div>
  );
}

export default Home;