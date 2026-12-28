export default function SkillCard({ image, language, reel = [], index = 0 }) {
    // The real logo is first, so the reel rolls downward and lands on it.
    const strip = [image, ...reel]

    return (
        <div className="skill-card" style={{ '--i': index }}>
            <div className="reel">
                <div className="reel-strip">
                    {strip.map((src, i) => <img key={i} src={src} alt="" />)}
                </div>
            </div>
            <p className="skill-card-languages">{language}</p>
        </div>
    )
}
