import { useEffect, useState, useRef } from 'react';

import Walk_away_from_computer from "../../public/Animations/WalkAwayFromComputer"
import Walk_to_computer from '../../public/Animations/WalkToComputer'


import Monitor from './Computer/Monitor';
import Desktop from './Computer/Desktop';

import Pages from './Diary/Pages';

import Knowledge from './Skill&Knowledge/Knowledge';
import Skills from './Skill&Knowledge/Skill';
import Experience from './Skill&Knowledge/Experience'

import Clanker from './Clanker_Me/Me';

import Summary from '../TLDR/Summary'

export default function Room({ onReady }) {

    const [onComputer, setOnComputer] = useState(false)
    
    const computerState = useRef(onComputer)
    const [firstWalk, setWalk] = useState(false)

    const [onDiary, setOnDiary] = useState(false)
    
    const [summaryVisible, setSummaryVisible] = useState(false)

    // Tells when the page is loaded and passes such infomation to the loading page

    useEffect(() => {
        onReady();
    }, [onReady]);

    // Stops the first load to play the video

    useEffect(() => {
        if(computerState.current !== onComputer){
            setWalk(true)
        }
    }, [onComputer])


    return (
        <main>
            
            <Monitor onComputer={onComputer} setOnComputer={setOnComputer}/>

            <>      {/* Animation for walking to and from the computer */}
                {firstWalk && (
            
                    onComputer 
                    ? <Walk_to_computer/>
                    : <Walk_away_from_computer/>

                )}
            </>

            <Desktop onComputer={onComputer} setOnComputer={setOnComputer}/>


            <Pages onDiary={onDiary} setOnDiary={setOnDiary}/>

            <Knowledge />
            <Skills />
            <Experience />

            <Clanker onShowSummary={() => setSummaryVisible(true)} />

            <>
                {summaryVisible && <Summary />}
            </>

        </main>
    );
}