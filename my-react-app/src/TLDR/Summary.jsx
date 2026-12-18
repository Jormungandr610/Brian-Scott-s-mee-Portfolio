
import './SummaryStyle.css'

import ProjectCard from './ProjectCardSetup'
import EducationCard from './EducationCardSetup'
import SkillCard from './SkillCardSetup'
import ExperienceCard from './ExperienceCardSetup'

import cup from '../RoomContent/Diary/PageImgs/Cup3.jpg'






export default function Summary() {



    return (
        <div 
        className="summary-card">

            <div
            className='intro'>

                <h2>Brian Scott</h2>

                <p
                style={{
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word'
                }}>
                    I am a highly motivated and skilled software developer with a strong creative mindset that pushes me to find unique solutions to complex problems. 
                    I yearn for more knowledge to further imporve my skills and abilities, and I am always seeking for new challenges that shall allow for my own growth.
                    While I am a software developer, I too have quite the high intrest in the arts, such as drawing, and pottery, and I always strive to find ways to incorporate my artistic side into my work.
                    I am a highly adaptable individual, and I am always willing to learn new skills and technologies to stay ahead of the curve in the ever-evolving field of software development.
                </p>

            </div>

            <div
            className='bedroom-door'>

                <img
                src=''
                alt=''
                // onMouseEnter={}
                // onMouseLeave={}
                // onClick={}      add the room when clicked later
                />

            </div>
            
            <div
            className="summary-education-skills-experience">

                <div
                className="summary-education">

                    <h3>Education</h3>

                    <EducationCard 
                    title="BaseCamp Coding Bootcamp"
                    explanation="BaseCamp is a coding bootcamp that teaches students how to become full-stack web developers. The program is desiged to cover a wide range of topics, including HTML, CSS, JavaScript, React, Node.js, and more. 
                    Students will also learn how to work with databases, APIs, and version control systems like Git.
                    Basecamp not only teaches techinical skills, but teaches professionalsm skills that would be expected in a place of work.
                    Where to enter students must first be accepted via multiple interviews for selection."
                    />

                    <EducationCard
                    title='Calhoun City High School'
                    explanation='Calhoun City High School is the public high school I attended and graduated from.'
                    />

                </div>

                <div
                className="summary-skills">

                    <h3>Skills</h3>

                    <div
                    className="skill-cards">

                        <SkillCard 
                        image={cup}
                        language="React"
                        />

                        <SkillCard 
                        image={cup}
                        language="React"
                        />

                        <SkillCard 
                        image={cup}
                        language="React"
                        />


                        <SkillCard 
                        image={cup}
                        language="React"
                        />

                        <SkillCard 
                        image={cup}
                        language="React"
                        />

                        <SkillCard 
                        image={cup}
                        language="React"
                        />

                        <SkillCard 
                        image={cup}
                        language="React"
                        />


                        <SkillCard 
                        image={cup}
                        language="React"
                        />

                        <SkillCard 
                        image={cup}
                        language="React"
                        />

                    </div>
                    
                </div>

                <div
                className="summary-experience">

                    <h3>Experience</h3>

                    <ExperienceCard
                    title="Software Developer"
                    timeframe="2022 - Present"
                    position="Full Stack Developer"
                    skills={["React", "Node.js", "Express", "MongoDB", "JavaScript", "CSS"]}
                    />

                    <ExperienceCard
                    title="Software Developer"
                    timeframe="2022 - Present"
                    position="Full Stack Developer"
                    skills={["React", "Node.js", "Express", "MongoDB", "JavaScript", "CSS"]}
                    />

                </div>

            </div>

            <div
            className="summary-projects">

                <h3>Projects</h3>

                <div
                className="project-cards">

                    <ProjectCard
                    image={cup}
                    title="Project 1"
                    description="This is a brief description of Project 1. It showcases my skills in React and Node.js."
                    languages={['React', 'Node.js', 'Express', 'MongoDB', 'JavaScript', 'CSS']}
                    codeLink=""
                    documentationLink=""
                    launchLink=""
                    />

                </div>

            </div>

            <div
            className="summary-contact">

                <h3>Contact</h3>

                <div
                className="contact-info">

                    <div
                    className="contact-email">

                        <h4>Email</h4>
                        <a href="mailto:john.doe@example.com">john.doe@example.com</a>

                    </div>

                    <div
                    className="contact-phone">
                        <h4>Phone</h4>
                        <p>(123) 456-7890</p>
                    </div>

                    <div
                    className="contact-linkedin">
                        <h4>LinkedIn</h4>
                        <a href="https://linkedin.com/in/johndoe" target="_blank" rel="noopener noreferrer">
                            linkedin.com/in/johndoe
                        </a>
                    </div>

                    
                </div>
            </div>

        </div>
    )
}
