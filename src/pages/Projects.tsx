import { site } from '../data/site'
import { projects } from '../data/projects'
import ProjectList from '../components/ProjectList'
import styles from './Page.module.css'

export default function Projects() {
  return (
    <>
      <title>{`Projects | ${site.name}`}</title>
      <h1 className={styles.pageTitle}>Projects</h1>
      <p className={styles.lead}>
        Things I have built recently, with links to the code. Newest first.
      </p>
      <ProjectList projects={projects} headingLevel="h2" />
    </>
  )
}
