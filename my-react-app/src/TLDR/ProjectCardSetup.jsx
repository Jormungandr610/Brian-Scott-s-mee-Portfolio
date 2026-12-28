export default function ProjectCard({ image, title, description, languages = [], codeLink, documentationLink, launchLink }) {
    const links = [
        ['View code', codeLink],
        ['View documentation', documentationLink],
        ['Launch project', launchLink],
    ].filter(([, href]) => href)

    return (
        <article className="project-card">
            <img src={image} alt={title} />
            <div className="project-body">
                <h4>{title}</h4>
                <ul className="project-languages">
                    {languages.map((l) => <li key={l}>{l}</li>)}
                </ul>
                <p>{description}</p>
                <div className="project-buttons">
                    {links.map(([label, href]) => (
                        <a key={label} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
                    ))}
                </div>
            </div>
        </article>
    )
}
