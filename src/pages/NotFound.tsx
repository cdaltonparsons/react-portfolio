import { Link } from 'react-router-dom'
import { site } from '../data/site'
import styles from './Page.module.css'

export default function NotFound() {
  return (
    <>
      <title>{`Page not found | ${site.name}`}</title>
      <h1 className={styles.pageTitle}>Page not found</h1>
      <p className={styles.lead}>
        That page does not exist.{' '}
        <Link className="link" to="/">
          Go to the homepage
        </Link>
      </p>
    </>
  )
}
