# GitHub Explorer & Bookmark Hub

**[Live Demo →](https://anit-kumar-16.github.io/github-explorer/)**

A responsive React web app to search any GitHub developer, inspect their public repositories with live language filtering and sorting, bookmark profiles locally, and toggle between Light and Dark mode.

## Features
- **Live GitHub Search** — Search any GitHub username with an auto-focused input (`useRef`) and quick-try shortcuts.
- **Profile & Repositories** — Parallel API fetching (`Promise.all`) for user stats and repositories, with `404` (user not found) and `403` (API rate limit) error handling.
- **Language Filter & Sort** — Dynamically filter repositories by programming language (`Set`) and sort by Recently Updated or Most Stars.
- **Persistent Bookmarks** — Save and remove developers with a live navbar counter synced to `localStorage`.
- **Dark / Light Mode** — Global theme switcher built with React `useContext` and Tailwind CSS v4 `dark:` variants, persisted in `localStorage`.

## Tech Stack
- **Frontend:** React, Vite
- **Routing:** React Router (`HashRouter`)
- **Styling:** Tailwind CSS v4
- **Data:** GitHub REST API
- **Deployment:** GitHub Pages (GitHub Actions)

## Run Locally
```bash
git clone [https://github.com/Anit-Kumar-16/github-explorer.git](https://github.com/Anit-Kumar-16/github-explorer.git)
cd github-explorer
npm install
npm run dev
```
