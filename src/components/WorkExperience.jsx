export function WorkExperience({ workExperience }) {
  const items = workExperience?.items ?? []

  if (items.length === 0) {
    return null
  }

  return (
    <section
      className="section work-experience entrance"
      aria-labelledby="work-experience-heading"
    >
      <h2 className="section__heading" id="work-experience-heading">
        {workExperience.heading}
      </h2>
      <div className="projects__list">
        {items.map((item) => (
          <article
            className="project-card"
            key={`${item.role}-${item.organization}`}
          >
            <div className="project-card__heading">
              <h3 className="project-card__title">{item.role}</h3>
              {item.period && (
                <span className="project-card__status">{item.period}</span>
              )}
            </div>
            <p className="project-card__industry">
              {item.organization}
              {item.type ? ` · ${item.type}` : ''}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
