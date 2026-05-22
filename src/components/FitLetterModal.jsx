import { useState, useEffect } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";

function FitLetterModal({
  candidate,
  darkMode,
  onClose,
}) {
  const [letter, setLetter] = useState("");
  const [loading, setLoading] = useState(false);

  const [copied, setCopied] =
    useState(false);

  const [error, setError] =
    useState("");

  const {
    owner,
    repo,
    matchedSkills,
    score,
  } = candidate;

  const generateFallback = () => {
    return `
${owner.login} appears to be a strong developer match based on GitHub activity.

Their repository "${repo.name}" demonstrates experience in ${
      repo.language || "software development"
    } and aligns with required skills like ${
      matchedSkills?.join(", ") ||
      "general engineering"
    }.

With a match score of ${score}%, this candidate is worth reviewing further and may be a strong fit for the role.
`;
  };

  const generateLetter = async () => {
    if (loading) return;

    setLoading(true);
    setError("");

    try {
      const API_KEY =
        import.meta.env
          .VITE_GEMINI_API_KEY;

      if (!API_KEY) {
        throw new Error(
          "Gemini API key missing"
        );
      }

      const genAI =
        new GoogleGenerativeAI(API_KEY);

      const model =
        genAI.getGenerativeModel({
          model: "gemini-1.5-flash-latest",
        });

      const prompt = `
You are a technical recruiter.

Write a short professional candidate fit summary.

Candidate:
${owner.login}

Repository:
${repo.name}

Description:
${repo.description || "No description"}

Skills:
${
  matchedSkills?.join(", ") ||
  "General development"
}

Language:
${repo.language || "Unknown"}

Match Score:
${score}%

Write:
1. Developer overview
2. Why skills match
3. Hiring recommendation

Keep under 120 words.
`;

      const result =
        await model.generateContent(
          prompt
        );

      const response =
        await result.response;

      const text = response.text();

      setLetter(text);
    } catch (err) {
      console.log(err);

      setError(
        "AI unavailable. Showing fallback summary."
      );

      setLetter(generateFallback());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    generateLetter();
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(
      letter
    );

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      <div
        className={`relative w-full max-w-2xl rounded-3xl border shadow-2xl p-6 ${
          darkMode
            ? "bg-[#0B1120] border-white/10 text-white"
            : "bg-white border-slate-200 text-slate-900"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <img
              src={owner.avatar_url}
              alt={owner.login}
              className="w-12 h-12 rounded-xl"
            />

            <div>
              <h2 className="text-xl font-bold">
                AI Candidate Analysis
              </h2>

              <p
                className={`text-sm ${
                  darkMode
                    ? "text-white/50"
                    : "text-slate-500"
                }`}
              >
                {owner.login} • {score}%
                match
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-xl opacity-60 hover:opacity-100"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div
          className={`rounded-2xl border p-5 min-h-[240px] ${
            darkMode
              ? "bg-[#020817] border-white/10"
              : "bg-slate-50 border-slate-200"
          }`}
        >
          {loading ? (
            <div className="flex flex-col items-center justify-center h-40">
              <div className="w-10 h-10 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mb-4" />

              <p className="text-sm opacity-70">
                Generating AI analysis...
              </p>
            </div>
          ) : (
            <>
              {error && (
                <div className="mb-4 text-yellow-400 text-sm">
                  {error}
                </div>
              )}

              <p className="leading-8 whitespace-pre-wrap text-sm opacity-90">
                {letter}
              </p>
            </>
          )}
        </div>

        {/* Buttons */}
        <div className="flex gap-3 mt-5">
          <button
            onClick={generateLetter}
            className="flex-1 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 transition text-white font-medium"
          >
            Regenerate
          </button>

          <button
            onClick={handleCopy}
            className={`flex-1 py-3 rounded-xl border transition ${
              darkMode
                ? "border-white/10 hover:bg-white/10"
                : "border-slate-200 hover:bg-slate-100"
            }`}
          >
            {copied
              ? "✓ Copied"
              : "Copy"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default FitLetterModal;