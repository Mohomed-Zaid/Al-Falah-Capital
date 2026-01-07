# Al-Falah Capital

A modern, responsive Islamic investment website built with React + Vite and Tailwind CSS. Includes:

- Home page with key highlights and featured services
- Services page with Shariah-compliant offerings
- Blog with dynamic article pages using reusable components
- Contact page with a validated form (offline demo)
- Offline rule-based chatbot (no external APIs)
- React Router for smooth navigation
- Context-based state for posts, services, and chatbot

## Tech

- React 18, Vite 5
- Tailwind CSS 3, Typography plugin
- React Router 6

## Getting Started

Prerequisites:
- Node.js 18+ and npm

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Then open the URL printed in your terminal (usually http://localhost:5173).

Build for production:

```bash
npm run build
npm run preview
```

## Notes

- The chatbot is fully offline and rule-based using simple keyword matching.
- The Contact form demonstrates validation and success UX without a backend.
- Tailwind IntelliSense is recommended to silence CSS editor warnings for `@tailwind` and `@apply`.
