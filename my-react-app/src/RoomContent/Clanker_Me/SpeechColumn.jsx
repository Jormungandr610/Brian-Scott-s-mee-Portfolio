



export default function SpeechColumn({ text, options = [], onOptionSelect }) {
    return (
        <div 
        className="speech-column">

            <div
            className="speech-text">

                <p>
                    {text}
                </p>

            </div>

            <div
            className="questions">
                {options.map((option) => (
                    <button
                        key={option}
                        type="button"
                        onClick={() => onOptionSelect(option)}
                    >
                        {option}
                    </button>
                ))}
            </div>

        </div>
    );
}