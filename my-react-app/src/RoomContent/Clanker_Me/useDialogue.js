import { useState } from 'react'
import responses from './Responses.json'

const intro = responses.Intro

export default function useDialogue() {
    const [text, setText] = useState(intro.Base[0] ?? '')

    function selectResponse(option) {
        const response = intro[option]

        if (response) {
            setText(response[0] ?? '')
        }
    }

    return {
        text,
        options: intro.Responses,
        selectResponse,
    }
}
