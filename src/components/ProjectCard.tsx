import type { Project } from '../data/projects'
import ExternalLink from './ExternalLink'
import styles from './ProjectCard.module.css'

type Props = {
  project: Project
  /** Heading level, so the page outline stays correct wherever the card is used. */
  as?: 'h2' | 'h3'
}

export default function ProjectCard({ project, as: Heading = 'h3' }: Props) {
  const { title, pitch, tech, repo, demo, image, date } = project

  return (
    <article className={`${styles.card} ${image ? styles.hasImage : ''}`}>
      {image && (
        <div className={styles.shot}>
          <img src={`/projects/${image}`} alt={`Screenshot of ${title}`} loading="lazy" />
        </div>
      )}
      <div className={styles.body}>
        <div className={styles.top}>
          <Heading className={styles.title}>{title}</Heading>
          {date && <span className={styles.date}>{date}</span>}
        </div>
        <p className={styles.pitch}>{pitch}</p>
        <ul className={styles.tags} aria-label="Built with">
          {tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className={styles.links}>
          {demo && (
            <ExternalLink className="link" href={demo}>
              Try it
            </ExternalLink>
          )}
          <ExternalLink className="link" href={repo}>
            View code
          </ExternalLink>
        </div>
      </div>
    </article>
  )
}
