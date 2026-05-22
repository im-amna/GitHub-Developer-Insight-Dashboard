import { useState } from "react";

function JobDescriptionInput({
  onAnalyze,
  loading,
  darkMode,
}) {
  const [jobDescription, setJobDescription] =
    useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!jobDescription.trim()) return;

    onAnalyze(jobDescription);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-2xl border p-5 transition ${
        darkMode
          ? "bg-[#111827] border-white/10"
          : "bg-white border-slate-200 shadow-sm"
      }`}
    >
      <div className="mb-4">
        <h3 className="text-lg font-semibold">
          Paste Job Description
        </h3>

        <p
          className={`text-sm mt-1 ${
            darkMode
              ? "text-white/50"
              : "text-slate-500"
          }`}
        >
          AI will analyze skills and find
          matching developers.
        </p>
      </div>

      <textarea
        rows={6}
        placeholder="Looking for a React developer with TypeScript and Tailwind CSS experience..."
        value={jobDescription}
        onChange={(e) =>
          setJobDescription(e.target.value)
        }
        className={`w-full rounded-xl border p-4 resize-none outline-none transition ${
          darkMode
            ? "bg-[#0B1120] border-white/10 text-white placeholder-white/30"
            : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400"
        }`}
      />

      <div className="flex justify-end mt-4">
        <button
          type="submit"
          disabled={loading}
          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition disabled:opacity-50"
        >
          {loading
            ? "Analyzing..."
            : "Find Developers"}
        </button>
      </div>
    </form>
  );
}

export default JobDescriptionInput;

