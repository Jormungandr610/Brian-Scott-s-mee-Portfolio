
export default function CopyButton({ text }) {

    const copyText = () => {
        navigator.clipboard.writeText("Hello! This text was copied.")
            .then(() => {
                alert("Text copied!");
            })
            .catch((error) => {
                console.error("Failed to copy:", error);
            });
    };

    return (
        <button 
        onClick={copyText}>
            {text}
        </button>
    );
}
