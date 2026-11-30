# Ahlam Nuru - Portfolio

My personal portfolio. It started as a bootcamp project to practice React Router and is now growing into a full-stack site.

Live site: https://portifolio-qk3s.vercel.app

## Stack

React, TypeScript, Vite, Tailwind CSS v4, React Router, react-icons. Contact form: Formspree.
Coming next: a Node.js + Express API with a database for the visitor counter and project likes.

## Features

- Home, About, Projects, project detail pages, Contact and a 404 page
- Projects filter that lives in the URL (`/projects?tech=React`), so it can be shared
- Command palette: press `Ctrl K` (or `Cmd K`) to jump to any page or project
- Dark and light mode, saved in the browser

## How to update it later

Everything you edit often lives in `src/data/`:

- `profile.ts` - name, intro, links, email, Formspree id, learning path
- `skills.ts` - add a skill with one line and set its level (Comfortable, Learning, Basics)
- `projects.ts` - add a project object; set `featured: true` to show it on the home page.
  Optional: `liveUrl` and `highlights` for the detail page.
  Put its screenshot in `public/images/` and use the path `/images/name.webp`.

## Run it

```bash
pnpm install
pnpm dev
pnpm build
```