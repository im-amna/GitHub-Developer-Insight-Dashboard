# ANSWERS.md

## 1. How to run the project

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

---

## 2. Stack choice

I selected React with Vite because it provides fast development, reusable component architecture, and efficient API integration.

Tailwind CSS helped rapidly build a responsive and modern UI without writing large CSS files.

Axios simplified API requests and centralized error handling.

A more complex full-stack setup would have added unnecessary overhead for an API-consumption-focused assessment.

---

## 3. One real edge case handled

Edge case:
GitHub API rate limit exceeded.

Location:
`src/hooks/useGithubUser.js`

Handling:
The application checks for HTTP 403 responses and displays a clear user-friendly message instead of crashing or showing broken UI.

Without handling:
Users would experience failed requests with no explanation, leading to poor user experience.

---

## 4. AI usage

AI tools used:
- ChatGPT

Used for:
- feature planning
- debugging assistance
- UI improvement suggestions
- documentation drafting

One modification made:
The original architecture suggestions were simplified to keep the project maintainable and achievable within the assessment time limit.

---

## 5. Honest gap

One current limitation is that the developer summary feature uses basic heuristic analysis.

With more time, I would improve this feature using:
- contribution analysis
- repository topic analysis
- commit frequency analysis
- advanced GitHub statistics