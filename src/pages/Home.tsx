import { Link } from 'react-router-dom'
import { site } from '../data/site'
import { projects } from '../data/projects'
import ProjectList from '../components/ProjectList'
import styles from './Page.module.css'

export default function Home() {
  const featured = projects.filter((p) => p.featured)

  return (
    <>
      <title>{`${site.name} | ${site.headline}`}</title>
      <h1 className={styles.intro}>
        {site.intro.before}
        <mark>{site.intro.highlight}</mark>
        {site.intro.after}
      </h1>

      <section aria-labelledby="featured-heading">
        <div className={styles.sectionHead}>
          <h2 id="featured-heading">Featured projects</h2>
          {featured.length < projects.length && (
            <Link className="link" to="/projects">
              See all projects
            </Link>
          )}
        </div>
        <ProjectList projects={featured} />
      </section>
    </>
  )
}
