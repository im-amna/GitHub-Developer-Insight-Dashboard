# GitHub Developer Insight Dashboard

A modern and responsive GitHub analytics dashboard built with React and the GitHub REST API.

The application allows users to search GitHub developers and analyze their repositories, languages, activity, and developer strengths through a clean UI.

---

## Features

- GitHub profile search
- Developer analytics dashboard
- Repository insights
- Language breakdown visualization
- Pie chart analytics
- Recent GitHub activity feed
- Developer strength summary
- Repository sorting
- Loading skeletons
- Error handling
- Responsive design
- Dark / Light mode toggle

---

## Tech Stack

- React
- Vite
- Tailwind CSS
- Axios
- Recharts
- React Icons

---

## Installation

Clone repository:

```bash
git clone https://github.com/im-amna/GitHub-Developer-Insight-Dashboard
```

Move into project:

```bash
cd GitHub-Developer-Insight-Dashboard
```

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

---

## Build for Production

```bash
npm run build
```

---

## API Used

GitHub REST API

Endpoints used:
- `/users/:username`
- `/users/:username/repos`
- `/users/:username/events/public`

---

## Edge Cases Handled

- Empty input validation
- GitHub API rate limit

---

## Project Structure

```txt
src/
│
├── api/
├── components/
├── hooks/
├── pages/
├── utils/
└── styles/
```

---

## Main Features Explained

### Fetch Developers
Fetching profile based on the score from JD

### Compare developers
Comparing developers which one is most suitable

### Theme Toggle
Supports both dark and light mode for better user experience.

---

## Deployment

Deployed using Vercel.

---

## Future Improvements

- Search history
- Contribution heatmaps
- Advanced GitHub statistics
- Local storage persistence

---