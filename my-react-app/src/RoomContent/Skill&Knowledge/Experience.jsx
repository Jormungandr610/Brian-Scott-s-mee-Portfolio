
import { useState } from 'react';

import HoverImage from './HoveringMulti-IMG';

import NamedImages from './Images/AllImagesinname';

export default function Experience() {

    const [hoveredImage, setHoveredImage] = useState(null);
    
    return (
        <div
        className='experience'>
            

            <HoverImage
                id='experience1'
                src={NamedImages.Papa}
                text="This is the experience text for the first image."
                hoveredImage={hoveredImage}
                setHoveredImage={setHoveredImage}
            />

            <HoverImage
                id='experience2'
                src={NamedImages.Dishwasher}
                text="This is the experience text for the second image."
                hoveredImage={hoveredImage}
                setHoveredImage={setHoveredImage}
            />

        </div>
    )
}