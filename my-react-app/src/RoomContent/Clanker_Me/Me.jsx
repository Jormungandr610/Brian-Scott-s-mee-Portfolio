

import { useState } from 'react'

import SpeechColumn from './SpeechColumn'
import useDialogue from './useDialogue'

import NamedImages from '../Skill&Knowledge/Images/AllImagesinname';

export default function Me({ onShowSummary }) {
    const [isTalking, setIsTalking] = useState(false);
    const dialogue = useDialogue({ onShowSummary })

    return (

        <div
        className="me">

            <img
            src={NamedImages.Me}
            alt="Me"
            />

            <button
            type="button"
            onClick={() => setIsTalking(!isTalking)}
            >
                {isTalking ? 'Hide dialogue' : 'Talk'}
            </button>

            {isTalking && (

                <SpeechColumn
                text={dialogue.text}
                options={dialogue.options}
                onOptionSelect={dialogue.selectResponse}
                />

            )}
            
        </div>

    );
}