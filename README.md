# Kevin Rayhan Suxmono Portfolio

A personal portfolio website for Kevin Rayhan Suxmono. It presents his background, skills, selected projects, and contact links.

## Pages

| Route | Content |
| --- | --- |
| `/` | Introduction and links to projects and contact channels. |
| `/about` | Education, interests, internship experience, and profile photo. |
| `/work` | Technical skills, education, and work history. |
| `/projects` | Computer vision projects with video previews. |
| `/faq` | Answers about skills, projects, and work. |
| `/links` | Social profiles and email contact. |
| `/tech-stack` | Technologies used to build this portfolio. |

## Technology

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Roboto, Roboto Mono, and Zen Kaku Gothic New through `next/font`

## Requirements

- Node.js 20.9.0 or newer
- npm

## Run locally

Install dependencies and start the development server:

```sh
npm ci
npm run dev
```

Open the local URL printed by Next.js. The default is `http://localhost:3000`.

## Build and start

Create a production build before starting the production server:

```sh
npm run build
npm run start
```

## Lint

Run ESLint with the project script:

```sh
npm run lint
```

## Project files

- `src/app/` contains the pages and global styles.
- `src/components/` contains shared interface elements, including the navigation bar.
- `public/` contains the profile photo, project media, and other static assets.
