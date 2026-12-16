
import { useState } from 'react';

import HoverImage from './HoveringMulti-IMG';

import NamedImages from './Images/AllImagesinname';


export default function Skills() {
    const [hoveredImage, setHoveredImage] = useState(null);

    return (
        <div
        className='skills'>

            <HoverImage
                id='skill1'
                src={NamedImages.Python}
                text="This is the skill text for the first image."
                hoveredImage={hoveredImage}
                setHoveredImage={setHoveredImage}
            />

            <HoverImage
                id='skill2'
                src={NamedImages.HTML}
                text="This is the skill text for the second image."
                hoveredImage={hoveredImage}
                setHoveredImage={setHoveredImage}
            />

            <HoverImage
                id='skill3'
                src={NamedImages.CSS}
                text="This is the skill text for the third image."
                hoveredImage={hoveredImage}
                setHoveredImage={setHoveredImage}
            />

            <HoverImage
                id='skill4'
                src={NamedImages.Javascript}
                text="This is the skill text for the fourth image."
                hoveredImage={hoveredImage}
                setHoveredImage={setHoveredImage}
            />

            <HoverImage
                id='skill5'
                src={NamedImages.React}
                text="This is the skill text for the fifth image."
                hoveredImage={hoveredImage}
                setHoveredImage={setHoveredImage}
            />

            <HoverImage
                id='skill6'
                src={NamedImages.Django}
                text="This is the skill text for the fifth image."
                hoveredImage={hoveredImage}
                setHoveredImage={setHoveredImage}
            />

            <HoverImage
                id='skill7'
                src={NamedImages.Java}
                text="This is the skill text for the fifth image."
                hoveredImage={hoveredImage}
                setHoveredImage={setHoveredImage}
            />

            <HoverImage
                id='skill8'
                src={NamedImages.Spring}
                text="This is the skill text for the fifth image."
                hoveredImage={hoveredImage}
                setHoveredImage={setHoveredImage}
            />

        </div>
    )
}