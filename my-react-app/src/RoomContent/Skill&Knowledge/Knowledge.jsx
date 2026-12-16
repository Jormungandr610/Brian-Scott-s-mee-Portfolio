
import { useState } from 'react';

import HoverImage from './HoveringMulti-IMG';

import NamedImages from './Images/AllImagesinname';


export default function Knowledge() {

    const [hoveredImage, setHoveredImage] = useState(null);
    
    return (
        <div
        className='knowledge'>
            

            <HoverImage
                id='knowledge1'
                src={NamedImages.Basecamp}
                text="This is the knowledge text for the first image."
                hoveredImage={hoveredImage}
                setHoveredImage={setHoveredImage}
            />

            <HoverImage
                id='knowledge2'
                src={NamedImages.Graduation}
                text="This is the knowledge text for the second image."
                hoveredImage={hoveredImage}
                setHoveredImage={setHoveredImage}
            />

        </div>
    )
}