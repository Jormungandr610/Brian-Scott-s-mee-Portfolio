import { useState } from 'react'

export default function CopyButton({ label, value }) {
    const [status, setStatus] = useState('Copy')

    async function copy() {
        try {
            await navigator.clipboard.writeText(value)
            setStatus('Copied!')
        } catch {
            setStatus('Copy failed')
        }
        setTimeout(() => setStatus('Copy'), 1800)
    }

    return (
        <button className="copy-button" onClick={copy} aria-label={`Copy ${label}`}>
            {status}
        </button>
    )
}
