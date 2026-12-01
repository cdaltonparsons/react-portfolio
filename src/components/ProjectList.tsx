import type { Project } from '../data/projects'
import ProjectCard from './ProjectCard'
import styles from './ProjectList.module.css'

type Props = {
  projects: Project[]
  headingLevel?: 'h2' | 'h3'
}

export default function ProjectList({ projects, headingLevel }: Props) {
  return (
    <div className={styles.list}>
      {projects.map((p) => (
        <ProjectCard key={p.title} project={p} as={headingLevel} />
      ))}
    </div>
  )
}
