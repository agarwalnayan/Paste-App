# PasteHub — Paste-App

A pastebin-style web app for creating, viewing, editing and sharing text pastes, built with React, Redux Toolkit and Tailwind CSS.

**Live:** [paste-app-ten-mu.vercel.app](https://paste-app-ten-mu.vercel.app)

## Features

- **Create pastes** — give your paste a title and content, save it to your browser's local storage
- **View pastes** — open any saved paste with a clean reader view and its creation timestamp
- **Edit pastes** — update title and content of existing pastes
- **Delete pastes** — remove pastes you no longer need
- **Copy to clipboard** — copy paste content with one click, plus a dedicated share copy action
- **Search** — filter your pastes by title from the home screen
- **Persistent storage** — pastes live in `localStorage`, so they survive page reloads
- **Dark mode support** — Tailwind dark theme styles throughout
- **Toast notifications** — success feedback via React Hot Toast

## Tech stack

**Frontend:** React 19, Vite, React Router DOM (createBrowserRouter), Redux Toolkit, Tailwind CSS, PostCSS, Autoprefixer, react-hot-toast, Lucide React

## Project structure

```text
src/
  App.jsx            # router setup (/, /pastes, /pastes/:id)
  store.js           # Redux store with localStorage sync
  layout/            # Layout wrapper + Navbar
  components/
    Home.jsx         # create/edit form + search
    Paste.jsx        # paste list with search, edit/view/delete/copy/share
    ViewPaste.jsx    # single-paste reader + copy button
  redux/
    pasteSlice.js    # add/update/delete/reset pastes
  index.css          # Tailwind base + custom styles
```

## Run locally

```bash
npm install
npm run dev   # Vite dev server, usually http://localhost:5173
npm run build # production build -> dist/
npm run preview
```

No backend or API key required — everything runs in the browser.
