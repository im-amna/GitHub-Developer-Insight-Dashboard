import { useState } from "react";
import FitLetterModal from "./FitLetterModal";

function CandidateCard({
  candidate,
  rank,
  darkMode,
  compareMode,
  isSelected,
  onToggleCompare,
}) {
  const [showFitLetter, setShowFitLetter] = useState(false);
  const { owner, repo, score, matchedSkills } = candidate;

  const rankColors = [
    "bg-amber-400",
    "bg-slate-400",
    "bg-orange-700",
  ];

  return (
    <>
      <div
        className={`relative rounded-2xl border p-5 transition ${
          isSelected
            ? "border-blue-500 ring-2 ring-blue-500/30"
            : darkMode
            ? "bg-[#111827] border-white/10 hover:border-white/20"
            : "bg-white border-slate-200 shadow-sm hover:border-slate-300"
        } ${darkMode ? "bg-[#111827]" : "bg-white"}`}
      >
        {/* Compare checkbox */}
        {compareMode && (
          <button
            onClick={() => onToggleCompare(candidate)}
            className={`absolute top-4 left-4 w-6 h-6 rounded-md border-2 flex items-center justify-center transition ${
              isSelected
                ? "bg-blue-600 border-blue-600 text-white"
                : darkMode
                ? "border-white/20 hover:border-blue-400"
                : "border-slate-300 hover:border-blue-400"
            }`}
          >
            {isSelected && (
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </button>
        )}

        {/* Rank badge */}
        {rank <= 3 && (
          <div
            className={`absolute top-4 right-4 w-7 h-7 rounded-full ${rankColors[rank - 1]} flex items-center justify-center text-xs font-bold text-black`}
          >
            {rank}
          </div>
        )}

        {/* Avatar + username */}
        <div className="flex items-center gap-3 mb-5">
          <img
            src={owner.avatar_url}
            alt={owner.login}
            className="w-14 h-14 rounded-xl"
          />
          <div>
            <a
              href={owner.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className={`font-semibold hover:text-blue-500 transition ${
                darkMode ? "text-white" : "text-slate-900"
              }`}
            >
              {owner.login}
            </a>
            <p
              className={`text-sm mt-1 ${
                darkMode ? "text-white/50" : "text-slate-500"
              }`}
            >
              {score}% match
            </p>
          </div>
        </div>

        {/* Repo info */}
        <div
          className={`rounded-xl p-4 border ${
            darkMode
              ? "bg-[#0B1120] border-white/10"
              : "bg-slate-50 border-slate-200"
          }`}
        >
          <p
            className={`text-xs uppercase tracking-wide mb-2 ${
              darkMode ? "text-white/40" : "text-slate-400"
            }`}
          >
            Top Repository
          </p>
          <p className="font-semibold text-blue-500">{repo.name}</p>
          {repo.description && (
            <p
              className={`text-sm mt-2 leading-relaxed ${
                darkMode ? "text-white/60" : "text-slate-600"
              }`}
            >
              {repo.description}
            </p>
          )}
          <div className="flex items-center gap-4 mt-3">
            {repo.language && (
              <span className={`text-xs ${darkMode ? "text-white/40" : "text-slate-500"}`}>
                {repo.language}
              </span>
            )}
            {repo.stargazers_count > 0 && (
              <span className={`text-xs ${darkMode ? "text-white/40" : "text-slate-500"}`}>
                ⭐ {repo.stargazers_count.toLocaleString()}
              </span>
            )}
          </div>
        </div>

        {/* Matched skills */}
        {matchedSkills?.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {matchedSkills.map((skill, index) => (
              <span
                key={index}
                className={`px-2.5 py-1 rounded-lg text-xs ${
                  darkMode
                    ? "bg-[#0B1120] text-white/70 border border-white/10"
                    : "bg-slate-100 text-slate-600 border border-slate-200"
                }`}
              >
                {skill}
              </span>
            ))}
          </div>
        )}

        {/* Action buttons */}
        <div className="flex gap-2 mt-5">
          <a
            href={owner.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center rounded-xl bg-blue-600 hover:bg-blue-500 text-white py-2.5 text-sm font-medium transition"
          >
            View GitHub Profile
          </a>

          {/* AI Fit Letter Button */}
          <button
            onClick={() => setShowFitLetter(true)}
            title="Generate AI Fit Letter"
            className={`px-3 py-2.5 rounded-xl border text-sm transition ${
              darkMode
                ? "border-white/10 bg-white/5 hover:bg-white/10 text-white"
                : "border-slate-200 bg-white hover:bg-slate-100 text-slate-700"
            }`}
          >
            ✨
          </button>
        </div>
      </div>

      {/* Fit Letter Modal */}
      {showFitLetter && (
        <FitLetterModal
          candidate={candidate}
          darkMode={darkMode}
          onClose={() => setShowFitLetter(false)}
        />
      )}
    </>
  );
}

export default CandidateCard;