


export default function TextBubble({ text }) {
    return (
        <div className="text-bubble">
            <p
            style={{
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word'
            }}>
                {text}
            </p>
        </div>
    )
}