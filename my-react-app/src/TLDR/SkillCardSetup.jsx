


export default function SkillCardSetup({ image, language }) {


    return (

        <div
        className="skills-card">

            <img
            src={image}
            alt="Skill Image"
            />

            <div
            className="skills-card-languages">

                <p
                className="skill-vertical"
                style={{
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word'
                }}>
                    {language}
                </p>

            </div>

        </div>

    )
}