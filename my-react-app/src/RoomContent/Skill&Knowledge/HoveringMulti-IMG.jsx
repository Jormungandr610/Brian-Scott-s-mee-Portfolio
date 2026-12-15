
import TextBubble from './TextBubble';

export default function HoverImage({ id, src, text, hoveredImage, setHoveredImage }) {
    return (
        <div
            className="hover-image"
            onMouseEnter={() => setHoveredImage(id)}
            onMouseLeave={() => setHoveredImage(null)}
        >
            <img
                id={id}
                src={src}
                alt={id}
            />

            {hoveredImage === id && (
                <TextBubble text={text} />
            )}
        </div>
    );
}