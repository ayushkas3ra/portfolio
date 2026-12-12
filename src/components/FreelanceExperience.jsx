import { ProjectCard } from './ProjectCard.jsx'

export function FreelanceExperience({ freelance }) {
  const items = freelance?.items ?? []

  if (items.length === 0) {
    return null
  }

  return (
    <section
      className="section freelance entrance"
      aria-labelledby="freelance-heading"
    >
      <h2 className="section__heading" id="freelance-heading">
        {freelance.heading}
      </h2>
      <div className="projects__list">
        {items.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  )
}
