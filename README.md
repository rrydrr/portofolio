# rrydrr Portfolio

[![Next.js](https://img.shields.io/badge/Next.js-16.5.1-000000?style=flat&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=flat&logo=vercel&logoColor=white)](https://rrydrr.my.id)

Personal portfolio website for **rrydrr**, built with Next.js (App Router) to showcase profile, skills, selected projects, and contact information.

**Live Site:** [rrydrr.my.id](https://rrydrr.my.id) (deployed on [Vercel](https://vercel.com))

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org) (`16.5.1`, App Router)
- **UI Library:** [React](https://react.dev) (`19.3.1`)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Icons:** [Phosphor Icons](https://phosphoricons.com) (`@phosphor-icons/react`)
- **Typography:** Archivo & Fira Code (`next/font/google`)

## Getting Started

Run the development server locally:

```bash
bun dev
# or
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the result.

## Available Scripts

- `bun dev` — Starts the development server
- `bun run build` — Builds the application for production
- `bun start` — Starts the production server
- `bun run lint` — Runs ESLint checks

## Project Structure

- `app/layout.tsx` — Root layout, font configuration (`Archivo` & `Fira Code`), and site metadata
- `app/page.tsx` — Main portfolio page
- `app/globals.css` — Global styles and Tailwind CSS configuration
