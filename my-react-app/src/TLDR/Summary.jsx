import './SummaryStyle.css'
import useEffects from './useEffects'
import CopyButton from './CopyButton'

import ProjectCard from './ProjectCardSetup'
import EducationCard from './EducationCardSetup'
import SkillCard from './SkillCardSetup'
import ExperienceCard from './ExperienceCardSetup'
import { name, about, education, skills, experience, projects, contact, resume } from './portfolioData'

export default function Summary() {
    const page = useEffects()

    return (
        <div className="summary-card" ref={page}>
            <div className="scroll-progress" aria-hidden="true" />

            <header className="hero">
                <div className="bubbles" aria-hidden="true"><i /><i /><i /><i /><i /></div>
                <div className="intro">
                    <h2>{name.split(' ').map((w) => <span key={w}>{w} </span>)}</h2>
                    <p>{about}</p>
                    <nav>
                        <a href="#projects">See my projects</a>
                        <a href="#contact">Contact me</a>
                    </nav>
                </div>
                {/* Door to the room: add the click action here later */}
                <div className="bedroom-door" aria-hidden="true"><span /></div>
            </header>

            <div className="summary-education-skills-experience">
                <section className="summary-skills" data-reveal>
                    <div className="skills-heading">
                        <h3>Skills</h3>
                        <a className="resume-button" href={`${import.meta.env.BASE_URL}${resume}`}
                           target="_blank" rel="noopener noreferrer" aria-label="Resume">
                            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2h8l5 5v15H6zM14 2v5h5M9 12h7M9 16h7" /></svg>
                            <span>Resume</span>
                        </a>
                    </div>
                    <div className="skill-cards">
                        {skills.map((s, i) => (
                            <SkillCard key={s.language} {...s} index={i}
                                reel={[1, 2, 3, 4, 5].map((n) => skills[(i + n) % skills.length].image)} />
                        ))}
                    </div>
                </section>

                <section className="summary-experience" data-reveal>
                    <h3>Experience</h3>
                    {experience.map((e, i) => <ExperienceCard key={i} {...e} />)}
                </section>

                <section className="summary-education" data-reveal>
                    <h3>Education</h3>
                    {education.map((e) => <EducationCard key={e.title} {...e} />)}
                </section>
            </div>

            <section className="summary-projects" id="projects" data-reveal>
                <h3>Projects</h3>
                <div className="project-cards">
                    {projects.map((p) => <ProjectCard key={p.title} {...p} />)}
                </div>
            </section>

            <footer className="summary-contact" id="contact" data-reveal>
                <h3>Contact</h3>
                <div className="contact-info">
                    <div className="contact-email">
                        <h4>Email</h4>
                        <a href={`mailto:${contact.email}`}>{contact.email}</a>
                        <CopyButton label="email" value={contact.email} />
                    </div>
                    <div className="contact-phone">
                        <h4>Phone</h4>
                        <p>{contact.phone}</p>
                        <CopyButton label="phone" value={contact.phone} />
                    </div>
                    <div className="contact-linkedin">
                        <h4>LinkedIn</h4>
                        <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                            {contact.linkedin.replace('https://', '')}
                        </a>
                        <CopyButton label="LinkedIn" value={contact.linkedin} />
                    </div>
                </div>
            </footer>
        </div>
    )
}
