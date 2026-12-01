# Adding a project

Adding a project takes one edit to one file. You never touch a page or a component.

## Steps

1. Open `src/data/projects.ts`.
2. Copy the template below and paste it into the `projects` list where you want it to appear. The order in the file is the order on the site, so put your newest or best work at the top.
3. Fill in the fields. Only the first four are required.
4. Commit and push to `main`. Netlify rebuilds the site and it goes live in about a minute.

## Template

```ts
  {
    title: 'Project name',
    pitch: 'One or two sentences on what it does and why it is interesting.',
    tech: ['TypeScript', 'React'],
    repo: 'https://github.com/cdaltonparsons/repo-name',
    // Optional, delete any line you do not need:
    demo: 'https://link-to-a-live-version',
    image: 'repo-name.png',
    featured: true,
    date: '2026',
  },
```

## What each field does

| Field      | Required | What it does                                                              |
| ---------- | -------- | ------------------------------------------------------------------------- |
| `title`    | Yes      | The project's name on its card.                                           |
| `pitch`    | Yes      | The short description. Write it for a hiring manager, not a developer.    |
| `tech`     | Yes      | Small tags for the main tools and languages. Three to five works best.    |
| `repo`     | Yes      | The GitHub link behind "View code".                                       |
| `demo`     | No       | Adds a "Try it" link to a live version.                                   |
| `image`    | No       | A screenshot. Put the file in `public/projects/` and write its name here. |
| `featured` | No       | `true` also shows the project on the homepage.                            |
| `date`     | No       | Shown in the corner of the card, such as `2026` or `Oct 2026`.            |

## Screenshots

Save screenshots as `.png` or `.jpg` in `public/projects/`. A wide image around 1600 by 900 pixels looks best. When a card has a screenshot and there is room, the image sits beside the text and every other card flips sides. Without a screenshot, the card is text only.

## Check it before you push

Run `npm run dev` and open the address it prints. The page updates as you save.
