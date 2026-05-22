import { useState } from "react";
import CandidateCard from "./CandidateCard";

// Compare table showing two candidates side by side
function ComparePanel({ selected, darkMode, onClose }) {
  const [a, b] = selected;

  const rows = [
    {
      label: "Match Score",
      valA: `${a.score}%`,
      valB: `${b.score}%`,
      highlight: true,
    },
    {
      label: "Username",
      valA: a.owner.login,
      valB: b.owner.login,
    },
    {
      label: "Top Repository",
      valA: a.repo.name,
      valB: b.repo.name,
    },
    {
      label: "Primary Language",
      valA: a.repo.language || "—",
      valB: b.repo.language || "—",
    },
    {
      label: "Stars",
      valA: a.repo.stargazers_count?.toLocaleString() || "0",
      valB: b.repo.stargazers_count?.toLocaleString() || "0",
    },
    {
      label: "Matched Skills",
      valA: a.matchedSkills?.join(", ") || "—",
      valB: b.matchedSkills?.join(", ") || "—",
    },
    {
      label: "Repo Description",
      valA: a.repo.description || "—",
      valB: b.repo.description || "—",
    },
  ];

  return (
    <div
      className={`mt-10 rounded-2xl border overflow-hidden ${
        darkMode ? "border-white/10 bg-[#111827]" : "border-slate-200 bg-white shadow-sm"
      }`}
    >
      {/* Header */}
      <div
        className={`flex items-center justify-between px-6 py-4 border-b ${
          darkMode ? "border-white/10" : "border-slate-200"
        }`}
      >
        <h3 className="font-bold text-lg">Side-by-Side Comparison</h3>
        <button
          onClick={onClose}
          className={`text-sm px-3 py-1.5 rounded-lg border transition ${
            darkMode
              ? "border-white/10 hover:bg-white/10 text-white/60"
              : "border-slate-200 hover:bg-slate-100 text-slate-500"
          }`}
        >
          Close
        </button>
      </div>

      {/* Candidate headers */}
      <div
        className={`grid grid-cols-3 border-b ${
          darkMode ? "border-white/10 bg-[#0B1120]" : "border-slate-200 bg-slate-50"
        }`}
      >
        <div className="p-4" />
        {[a, b].map((c, i) => (
          <div key={i} className="p-4 flex items-center gap-3">
            <img
              src={c.owner.avatar_url}
              alt={c.owner.login}
              className="w-10 h-10 rounded-xl"
            />
            <div>
              <p className="font-semibold text-sm">{c.owner.login}</p>
              <p className={`text-xs ${darkMode ? "text-white/40" : "text-slate-500"}`}>
                {c.score}% match
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Rows */}
      {rows.map((row, i) => (
        <div
          key={i}
          className={`grid grid-cols-3 border-b last:border-0 ${
            darkMode ? "border-white/5" : "border-slate-100"
          }`}
        >
          <div
            className={`p-4 text-xs font-medium uppercase tracking-wide ${
              darkMode ? "text-white/40" : "text-slate-400"
            }`}
          >
            {row.label}
          </div>
          {[row.valA, row.valB].map((val, j) => {
            const isWinner =
              row.highlight &&
              ((j === 0 && a.score >= b.score) || (j === 1 && b.score > a.score));
            return (
              <div
                key={j}
                className={`p-4 text-sm ${
                  isWinner ? "text-blue-500 font-bold" : darkMode ? "text-white/80" : "text-slate-700"
                }`}
              >
                {val}
              </div>
            );
          })}
        </div>
      ))}

      {/* GitHub links */}
      <div className={`grid grid-cols-3 p-4 border-t ${darkMode ? "border-white/10" : "border-slate-100"}`}>
        <div />
        {[a, b].map((c, i) => (
          <div key={i} className="pr-4">
            <a
              href={c.owner.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full rounded-xl bg-blue-600 hover:bg-blue-500 text-white py-2.5 text-sm font-medium transition"
            >
              View Profile
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

function TalentResults({ candidates, darkMode }) {
  const [compareMode, setCompareMode] = useState(false);
  const [selectedForCompare, setSelectedForCompare] = useState([]);
  const [showCompare, setShowCompare] = useState(false);

  const toggleCompareMode = () => {
    setCompareMode(!compareMode);
    setSelectedForCompare([]);
    setShowCompare(false);
  };

  const toggleCandidate = (candidate) => {
    setSelectedForCompare((prev) => {
      const exists = prev.find((c) => c.owner.login === candidate.owner.login);
      if (exists) return prev.filter((c) => c.owner.login !== candidate.owner.login);
      if (prev.length >= 2) return prev; // max 2
      return [...prev, candidate];
    });
    setShowCompare(false);
  };

  const isSelected = (candidate) =>
    selectedForCompare.some((c) => c.owner.login === candidate.owner.login);

  return (
    <div className="mt-14">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold">Top Developer Matches</h2>
          <p className={`text-sm mt-1 ${darkMode ? "text-white/50" : "text-slate-500"}`}>
            {candidates.length} developers found
          </p>
        </div>

        {/* Compare toggle */}
        <button
          onClick={toggleCompareMode}
          className={`px-4 py-2 rounded-xl border text-sm font-medium transition ${
            compareMode
              ? "bg-blue-600 border-blue-600 text-white"
              : darkMode
              ? "border-white/10 bg-white/5 hover:bg-white/10 text-white"
              : "border-slate-200 bg-white hover:bg-slate-100 text-slate-700"
          }`}
        >
          {compareMode ? "Exit Compare" : "⇄ Compare Mode"}
        </button>
      </div>

      {/* Compare instructions */}
      {compareMode && (
        <div
          className={`mb-5 p-4 rounded-xl border flex items-center justify-between ${
            darkMode
              ? "bg-blue-600/10 border-blue-500/30 text-blue-300"
              : "bg-blue-50 border-blue-200 text-blue-700"
          }`}
        >
          <p className="text-sm">
            {selectedForCompare.length === 0
              ? "Select 2 candidates to compare side by side"
              : selectedForCompare.length === 1
              ? "Select 1 more candidate"
              : "2 candidates selected — ready to compare!"}
          </p>
          {selectedForCompare.length === 2 && (
            <button
              onClick={() => setShowCompare(true)}
              className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition"
            >
              Compare Now
            </button>
          )}
        </div>
      )}

      {/* Cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {candidates.map((candidate, index) => (
          <CandidateCard
            key={index}
            candidate={candidate}
            rank={index + 1}
            darkMode={darkMode}
            compareMode={compareMode}
            isSelected={isSelected(candidate)}
            onToggleCompare={toggleCandidate}
          />
        ))}
      </div>

      {/* Compare panel */}
      {showCompare && selectedForCompare.length === 2 && (
        <ComparePanel
          selected={selectedForCompare}
          darkMode={darkMode}
          onClose={() => setShowCompare(false)}
        />
      )}
    </div>
  );
}

export default TalentResults;