import { NavLink } from 'react-router-dom'
import { site } from '../data/site'
import ExternalLink from './ExternalLink'
import styles from './Sidebar.module.css'

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.inner}>
        <img
          className={styles.photo}
          src={site.photo}
          alt={`Portrait of ${site.name}`}
          width={400}
          height={400}
        />
        <div className={styles.who}>
          <p className={styles.name}>
            <NavLink to="/">{site.name}</NavLink>
          </p>
          <p className={styles.headline}>{site.headline}</p>
        </div>
        <p className={styles.bio}>{site.bio}</p>

        <nav aria-label="Main" className={styles.nav}>
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/projects">Projects</NavLink>
        </nav>

        <div className={styles.buttons}>
          <ExternalLink className={`${styles.btn} ${styles.primary}`} href={site.links.github}>
            GitHub
          </ExternalLink>
          <ExternalLink className={styles.btn} href={site.links.linkedin}>
            LinkedIn
          </ExternalLink>
        </div>
      </div>
    </aside>
  )
}
