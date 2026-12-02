# Charlie Parsons, portfolio

My personal portfolio site: who I am, and the projects I have built recently.

Built with React, TypeScript and Vite. Styled with plain CSS Modules, with every color and size kept as a variable in one file. Hosted on Netlify, which rebuilds the site on every push to `main`.

## Run it locally

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open the address it prints, usually http://localhost:5173.

## Common changes

| I want to...                     | Edit this                                                               |
| -------------------------------- | ----------------------------------------------------------------------- |
| Add or reorder projects          | `src/data/projects.ts` (see [ADDING-A-PROJECT.md](ADDING-A-PROJECT.md)) |
| Change my bio, headline or links | `src/data/site.ts`                                                      |
| Change colors, fonts or spacing  | `src/styles/tokens.css`                                                 |
| Swap the headshot                | Replace `public/headshot.jpg` with a square photo                       |

## Scripts

| Command           | What it does                                |
| ----------------- | ------------------------------------------- |
| `npm run dev`     | Starts the local dev server                 |
| `npm run build`   | Type-checks and builds the site into `dist` |
| `npm run preview` | Serves the built site locally               |
| `npm run lint`    | Checks the code for common mistakes         |
| `npm run format`  | Formats every file with Prettier            |

## How it is organized

```
src/
  data/        projects.ts and site.ts, the only files most changes need
  components/  Layout, Sidebar, ProjectCard, ProjectList, Footer
  pages/       Home, Projects, NotFound
  styles/      tokens.css (the look) and global.css (base styles)
public/        headshot, favicon, link preview image, project screenshots
netlify.toml   build settings for Netlify
```

## Deploying

The site deploys to Netlify. To set it up the first time, sign in to Netlify with GitHub, choose "Add new site", pick this repo, and accept the settings it reads from `netlify.toml`. After that, every push to `main` goes live on its own, and every pull request gets a preview link.
