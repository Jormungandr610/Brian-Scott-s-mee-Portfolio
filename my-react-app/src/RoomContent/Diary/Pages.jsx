

import { useEffect, useState } from 'react'

import book from './PageImgs/bowl2.jpg'
import right from './PageImgs/Vase4.jpg'
import left from './PageImgs/Cup3.jpg'

import NamedImages from '../Skill&Knowledge/Images/AllImagesinname'



export default function Pages({ onDiary, setOnDiary }) {

    const [currentSection, setCurrentSection] = useState('1')
    const [hide, setHide] = useState('hidden')

    useEffect(() => {
        if (!onDiary) {
            return
        }

        function closeDiaryOnKeyPress(event) {
            if (event.key === 'b' || event.key === 'B') {
                setOnDiary(false)
            }
        }

        window.addEventListener('keydown', closeDiaryOnKeyPress)
        return () => window.removeEventListener('keydown', closeDiaryOnKeyPress)
    }, [onDiary, setOnDiary])

    return (
        <>
            <img
            src={NamedImages.Diary}
            alt="Diary"
            onClick={() => setOnDiary(!onDiary)}
            />

            {onDiary && (
                <div className="diary-pages">

                    <img
                    src={NamedImages.Opened}
                    alt="opened-diary"
                    />

                    {/* Section 1 */}
                    {currentSection === '1' && (
                        <>
                            

                            <div
                            id="page-1"
                            className="diary-page-left">

                                <p
                                style={{
                                    whiteSpace: 'pre-wrap',
                                    overflowWrap: 'break-word'
                                }}>

                                </p>

                            </div>

                                <div
                                id="page-2"
                                className="diary-page-right">

                                    <p
                                    style={{
                                        whiteSpace: 'pre-wrap',
                                        overflowWrap: 'break-word'
                                    }}>

                                    </p>

                                <div
                                className="turn-page-right"
                                onMouseEnter={() => setHide('visible')}
                                onMouseLeave={() => setHide('hidden')}
                                onClick={() => setCurrentSection('2')}>
                                    
                                    <img
                                        src={right}
                                        alt="Right Page"
                                        style={{ visibility: hide }}
                                        
                                    />
                                </div>
                            </div>
                        </>
                    )}

                    {/* Section 2 */}
                    {currentSection === '2' && (
                        <>
                            <div
                            id="page-3"
                            className="diary-page-left"
                            >

                                <p
                                style={{
                                    whiteSpace: 'pre-wrap',
                                    overflowWrap: 'break-word'
                                }}>

                                </p>

                                <div
                                className="turn-page-left"
                                onMouseEnter={() => setHide('visible')}
                                onMouseLeave={() => setHide('hidden')}
                                onClick={() => setCurrentSection('1')}>
                                    <img
                                        src={left}
                                        alt="Left Page"
                                        style={{ visibility: hide }}
                                        
                                    />
                                </div>
                            </div>

                            <div
                            id="page-4"
                            className="diary-page-right"
                            >

                                <p
                                style={{
                                    whiteSpace: 'pre-wrap',
                                    overflowWrap: 'break-word'
                                }}>

                                </p>
                                
                                <div className="turn-page-right">
                                    <img
                                    src={right}
                                    alt="Right Page"
                                    />
                                </div>
                            </div>
                        </>
                    )}

                </div>
            )}
        </> 
    )
}