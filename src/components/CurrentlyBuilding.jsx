import { ProjectCard } from './ProjectCard.jsx'

export function CurrentlyBuilding({ currentlyBuilding }) {
  const items = currentlyBuilding?.items ?? []

  if (items.length === 0) {
    return null
  }

  return (
    <section
      className="section currently-building entrance"
      aria-labelledby="currently-building-heading"
    >
      <h2 className="section__heading" id="currently-building-heading">
        {currentlyBuilding.heading}
      </h2>
      <div className="projects__list">
        {items.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  )
}
