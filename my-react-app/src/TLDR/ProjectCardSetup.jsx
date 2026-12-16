





export default function ProjectCard({ image, title, description, languages, codeLink, documentationLink, launchLink }) {


    return (

        <div className="project-card">

            <img
            src={image}
            alt="Project Image" 
            />

            <h3>{title}</h3>

            <div
            className="project-languages">

                <p>
                    {languages[0]}
                </p>

                <p>
                    {languages[1]}
                </p>

                <p>
                    {languages[2]}
                </p>

                <p>
                    {languages[3]}
                </p>

                <p>
                    {languages[4]}
                </p>

                <p>
                    {languages[5]}
                </p>

            </div>

            <p
            style={{
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word'
            }}>
                {description}
            </p>

            <div
            className="project-buttons">

                <button>
                    <a 
                    href={codeLink} 
                    target="_blank" 
                    rel="noopener noreferrer">
                        View Code
                    </a>
                </button>

                <button>
                    <a 
                    href={documentationLink} 
                    target="_blank" 
                    rel="noopener noreferrer">
                        View Documentation
                    </a>
                </button>

                <button>
                    <a 
                    href={launchLink} 
                    target="_blank" 
                    rel="noopener noreferrer">
                        Launch Project
                    </a>
                </button>

            </div>


        </div>
    )
}