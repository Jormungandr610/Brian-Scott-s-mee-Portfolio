
import { useState } from 'react';

import HoverImage from './HoveringMulti-IMG';

export default function Knowledge() {

    const [hoveredImage, setHoveredImage] = useState(null);
    
    return (
        <div
        className='knowledge'>
            

            <HoverImage
                id='knowledge1'
                src="path/to/knowledge-image.jpg"
                text="This is the knowledge text for the first image."
                hoveredImage={hoveredImage}
                setHoveredImage={setHoveredImage}
            />

            <HoverImage
                id='knowledge2'
                src="path/to/knowledge-image.jpg"
                text="This is the knowledge text for the second image."
                hoveredImage={hoveredImage}
                setHoveredImage={setHoveredImage}
            />

            <HoverImage
                id='knowledge3'
                src="path/to/knowledge-image.jpg"
                text="This is the knowledge text for the third image."
                hoveredImage={hoveredImage}
                setHoveredImage={setHoveredImage}
            />

            <HoverImage
                id='knowledge4'
                src="path/to/knowledge-image.jpg"
                text="This is the knowledge text for the fourth image."
                hoveredImage={hoveredImage}
                setHoveredImage={setHoveredImage}
            />

            <HoverImage
                id='knowledge5'
                src="path/to/knowledge-image.jpg"
                text="This is the knowledge text for the fifth image."
                hoveredImage={hoveredImage}
                setHoveredImage={setHoveredImage}
            />

        </div>
    )
}