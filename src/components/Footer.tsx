import { site } from '../data/site'
import styles from './Footer.module.css'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span>
        © {year} {site.name}
      </span>
      <span className={styles.links}>
        <a className="link" href={site.links.github}>
          GitHub
        </a>
        <a className="link" href={site.links.linkedin}>
          LinkedIn
        </a>
      </span>
    </footer>
  )
}
