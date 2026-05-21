# ANSWERS.md

## 1. How to run

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

---

## 2. Stack choice

I selected React with Vite because it provides fast development, clean component architecture, and easy API integration.

Tailwind CSS allowed rapid responsive UI development.

Axios simplified API handling and error management.

A worse choice would have been a large full-stack architecture because this assessment mainly focuses on consuming and presenting API data effectively.

---

## 3. One real edge case

Edge case handled:
GitHub API rate limit exceeded.

File:
src/hooks/useGithubUser.js

Handling:
The application checks for HTTP 403 responses and displays a user-friendly error message instead of breaking the UI.

Without this handling:
Users would see failed requests with no explanation, causing confusion and poor user experience.

---

## 4. AI usage

AI tools used:
- ChatGPT

Used for:
- project planning
- UI structure ideas
- architecture suggestions
- debugging support
- README drafting

One change made:
The original suggested structure was simplified to reduce unnecessary complexity and improve readability for a one-day assessment project.

---

## 5. Honest gap

One limitation is that the project currently uses basic heuristic logic for developer summaries.

With more time, I would improve this feature using more advanced repository analysis and contribution insights.