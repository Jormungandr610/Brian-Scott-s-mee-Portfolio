




import useState from "react";


export default function Me() {
    const [isTalking, setIsTalking] = useState(false);

    return (

        <div
        className="me">

            <img
            src="path/to/me-image.jpg"
            alt="Me"
            />

            <button
            onClick={() => setIsTalking(!isTalking)}
            >
                
                {isTalking && (
                    
                    
                    
                )}
                
            </button>
            
        </div>

    );
}