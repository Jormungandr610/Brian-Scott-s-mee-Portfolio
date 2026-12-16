import { useState } from 'react';

export default function ExperienceCardSetup({title, timeframe, position, skills = []}) {

    const [obtainedSkills, setobtainedSkills] = useState(false);

    return (

       <div
        className="experience-card">

            <h4>{title}</h4>

            <p>
                {timeframe}
            </p>

            <p>
                {position}
            </p>

            <button
            onClick={() => setobtainedSkills(!obtainedSkills)}>

                Obtained Skills

            </button>

            <div
            className="experience-skillsgained">

                {obtainedSkills && (

                    <ul>
                        {skills.map((skill, index) => (
                            <li key={`${skill}-${index}`}>{skill}</li>
                        ))}
                    </ul>

                )}

            </div>

        </div>
    );
}