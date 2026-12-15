


export default function SpeechBubble({ text }) {
    return (
        <div className="speech-bubble">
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








