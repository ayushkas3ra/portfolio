export function Skills({ skills }) {
  const groups = skills?.groups ?? []

  if (groups.length === 0) {
    return null
  }

  return (
    <section className="section skills entrance" aria-labelledby="skills-heading">
      <h2 className="section__heading" id="skills-heading">
        {skills.heading}
      </h2>
      <div className="skills__groups">
        {groups.map((group) => (
          <div className="skills__group" key={group.category}>
            <h3 className="skills__category">{group.category}</h3>
            <ul
              className="skills__tags"
              aria-label={`${group.category} technologies`}
            >
              {group.items.map((item) => (
                <li className="technology-tag" key={item}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
