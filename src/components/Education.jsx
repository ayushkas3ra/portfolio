export function Education({ education }) {
  const items = education?.items ?? []

  if (items.length === 0) {
    return null
  }

  return (
    <section
      className="section education entrance"
      aria-labelledby="education-heading"
    >
      <h2 className="section__heading" id="education-heading">
        {education.heading}
      </h2>
      <div className="projects__list">
        {items.map((item) => (
          <article className="project-card" key={item.degree}>
            <div className="project-card__heading">
              <h3 className="project-card__title">{item.degree}</h3>
              {item.graduationYear && (
                <span className="project-card__status">
                  Class of {item.graduationYear}
                </span>
              )}
            </div>
            <p className="project-card__industry">{item.major}</p>
            <p className="project-card__description">{item.university}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
