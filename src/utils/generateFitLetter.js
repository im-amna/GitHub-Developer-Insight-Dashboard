import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

const genAI = new GoogleGenerativeAI(API_KEY);

const generateFitLetter = async (candidate, skills) => {
  try {
    if (!API_KEY) {
      return `
❌ Gemini API key missing.

Add this in .env:

VITE_GEMINI_API_KEY=YOUR_KEY
      `;
    }

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash-latest",
    });

    const prompt = `
You are an AI recruiter.

Write a short professional fit summary.

Candidate Username:
${candidate.username}

Skills:
${skills.join(", ")}

GitHub Bio:
${candidate.bio || "No bio"}

Top Repository:
${candidate.topRepo || "No repo"}

Score:
${candidate.score}%

Keep response under 120 words.
`;

    const result = await model.generateContent(prompt);

    const response = await result.response;

    return response.text();
  } catch (error) {
    console.log(error);

    return `
❌ AI generation failed.

Possible reasons:
- Invalid Gemini API key
- API quota exceeded
- Internet issue

Please check your API key.
    `;
  }
};

export default generateFitLetter;