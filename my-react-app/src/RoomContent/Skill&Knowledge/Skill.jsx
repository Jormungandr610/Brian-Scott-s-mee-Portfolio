
import { useState } from 'react';

import HoverImage from './HoveringMulti-IMG';


export default function Skills() {
    const [hoveredImage, setHoveredImage] = useState(null);

    return (
        <div
        className='skills'>

            <HoverImage
                id='skill1'
                src="path/to/skill-image.jpg"
                text="This is the skill text for the first image."
                hoveredImage={hoveredImage}
                setHoveredImage={setHoveredImage}
            />

            <HoverImage
                id='skill2'
                src="path/to/skill-image.jpg"
                text="This is the skill text for the second image."
                hoveredImage={hoveredImage}
                setHoveredImage={setHoveredImage}
            />

            <HoverImage
                id='skill3'
                src="path/to/skill-image.jpg"
                text="This is the skill text for the third image."
                hoveredImage={hoveredImage}
                setHoveredImage={setHoveredImage}
            />

            <HoverImage
                id='skill4'
                src="path/to/skill-image.jpg"
                text="This is the skill text for the fourth image."
                hoveredImage={hoveredImage}
                setHoveredImage={setHoveredImage}
            />

            <HoverImage
                id='skill5'
                src="path/to/skill-image.jpg"
                text="This is the skill text for the fifth image."
                hoveredImage={hoveredImage}
                setHoveredImage={setHoveredImage}
            />


        </div>
    )
}