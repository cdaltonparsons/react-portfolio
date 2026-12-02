/**
 * Every project on the site lives in this file.
 *
 * To add a project, copy one of the entries below, paste it where you want it
 * to appear, and fill it in. The order here is the order on the page.
 * See ADDING-A-PROJECT.md for the full steps.
 */

export type Project = {
  /** The project's name, as you want it shown. */
  title: string
  /** One or two sentences that sell the project to a hiring manager. */
  pitch: string
  /** The main tools and languages, shown as small tags. */
  tech: string[]
  /** Link to the code on GitHub. */
  repo: string

  // Everything below is optional. Leave it out and the card adapts.

  /** Link to a live, working version people can try. */
  demo?: string
  /** A screenshot file name inside public/projects, such as "pdf-sign.png". */
  image?: string
  /** true puts the project on the homepage as well as the Projects page. */
  featured?: boolean
  /** When you built it, such as "2026" or "Oct 2026". */
  date?: string
}

export const projects: Project[] = [
  {
    title: 'Job Search Automation',
    pitch:
      'A pipeline that pulls listings from nine sources, scores them with Claude, and serves a daily digest and an Angular dashboard.',
    tech: ['Python', 'FastAPI', 'SQLite', 'Claude API', 'Angular'],
    repo: 'https://github.com/cdaltonparsons/job-search-automation',
    featured: true,
    date: '2026',
  },
  {
    title: 'Reading Tracker',
    pitch:
      'A reading list app built by a team of AI agents I designed, with me in the tech lead seat reviewing every change.',
    tech: ['TypeScript', 'Claude Code', 'Multi-agent'],
    repo: 'https://github.com/cdaltonparsons/reading-tracker',
    featured: true,
    date: '2026',
  },
  {
    title: 'Monsters Arcade',
    pitch:
      'A collection of ad-free browser games, from match-three to chess, with touch controls and tested game rules.',
    tech: ['TypeScript', 'Phaser', 'Vite'],
    repo: 'https://github.com/cdaltonparsons/monsters-arcade',
    featured: true,
    date: '2026',
  },
  {
    title: 'PDF Sign',
    pitch:
      'A free, private app for signing PDFs on your own computer. It lifts your signature from a photo and nothing is uploaded.',
    tech: ['Python', 'Flask', 'PyMuPDF'],
    repo: 'https://github.com/cdaltonparsons/pdf-sign',
    featured: true,
    date: '2026',
  },
]
