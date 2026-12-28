// Put your information here. The page updates itself from this file.
import pythonLogo from './Images/python.png'
import htmlLogo from './Images/html.png'
import cssLogo from './Images/css.png'
import javascriptLogo from './Images/javascript.png'
import reactLogo from './Images/react.png'
import djangoLogo from './Images/django.png'
import springLogo from './Images/spring.png'
import javaLogo from './Images/java.png'
import foodImg from './Images/my-fitty.png'
import potsImg from './Images/omg-potsss.png'

export const name = "Brian Scott"

export const about = "I am a highly motivated and skilled software developer with a strong creative mindset that pushes me to find unique solutions to complex problems. I yearn for more knowledge to further improve my skills and abilities, and I am always seeking for new challenges that shall allow for my own growth. While I am a software developer, I too have quite the high interest in the arts, such as drawing, and pottery, and I always strive to find ways to incorporate my artistic side into my work. I am a highly adaptable individual, and I am always willing to learn new skills and technologies to stay ahead of the curve in the ever-evolving field of software development."

export const education = [
    { title: "Base Camp Coding Academy, Water Valley, MS", explanation: "Software Development Program, expected graduation 2027. A non-profit academy where I earned a scholarship through a competitive interview process. I receive intensive training in programming languages, frameworks, databases, version control and professional software development practices, and take on leadership responsibilities that build communication, teamwork and accountability." },
    { title: "Calhoun City High School, Calhoun City, MS", explanation: "High school diploma, graduated 2026. Art Honors, and 2nd place in an art show." },
]

// One line per skill.
export const skills = [
    { language: "Python", image: pythonLogo },
    { language: "HTML", image: htmlLogo },
    { language: "CSS", image: cssLogo },
    { language: "JavaScript", image: javascriptLogo },
    { language: "React", image: reactLogo },
    { language: "Django", image: djangoLogo },
    { language: "Spring", image: springLogo },
    { language: "Java", image: javaLogo },
]

export const experience = [
    { title: "Papa Johns, Oxford, MS", timeframe: "2025 - Present", position: "Manager", skills: ["Leadership", "Communication", "Problem-solving", "Decision-making", "Daily operations", "Product quality"] },
]

// Copy a block to add a project. A link left as "" is hidden.
export const projects = [
    {
        title: "OMG POTSSS",
        image: potsImg,
        description: "A handmade pottery marketplace for independent potters and collectors. Sellers publish listings, manage inventory and receive buyer messages. Buyers can follow studios, request commissions, review purchases and pay with Stripe Checkout.",
        languages: ["Python", "Django", "Stripe"],
        codeLink: "https://github.com/Jormungandr610/OMG-POTSSS",
        documentationLink: "https://github.com/Jormungandr610/OMG-POTSSS#readme",
        launchLink: "",
    },
    {
        title: "My Fitty",
        image: foodImg,
        description: "A nutrition diary that tracks daily food intake. Search foods from USDA FoodData Central or create your own, log them by meal and date, and see daily totals. Calculators estimate calorie goals and protein needs, and your entries are saved in the browser.",
        languages: ["React", "JavaScript", "HTML", "CSS", "USDA API"],
        codeLink: "https://github.com/coreymfn/food_calorie_project",
        documentationLink: "https://github.com/coreymfn/food_calorie_project#readme",
        launchLink: "",
    },
]

export const contact = {
    email: "0o.brians.o0@gmail.com",
    phone: "662-637-7569",
    linkedin: "https://www.linkedin.com/in/brian-scott-ved/",
}

// The PDF lives in the public folder.
export const resume = "Brian_J_Scott__Resume.pdf"
