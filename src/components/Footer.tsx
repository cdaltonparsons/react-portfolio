import { site } from '../data/site'
import ExternalLink from './ExternalLink'
import styles from './Footer.module.css'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span>
        © {year} {site.name}
      </span>
      <span className={styles.links}>
        <ExternalLink className="link" href={site.links.github}>
          GitHub
        </ExternalLink>
        <ExternalLink className="link" href={site.links.linkedin}>
          LinkedIn
        </ExternalLink>
      </span>
    </footer>
  )
}
