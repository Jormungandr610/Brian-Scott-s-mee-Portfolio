import { useEffect, useState } from "react"


import Project1 from './Projects/Project1'
import Project2 from './Projects/Project2'
import Project3 from './Projects/Project3'
import Project4 from './Projects/Project4'



// import Icon1 from '.Images'
// import Icon2 from '.Images'
// import Icon3 from '.Images'
// import Icon4 from '.Images'

import Clock from './ActiveClock.jsx'
import useTaskbarPopups from "./TaskbarPopups.jsx"




export default function Desktop({onComputer, setOnComputer}){

    const Popups = useTaskbarPopups();

    const [viewingProject1, setView1] = useState(false)
    const [viewingProject2, setView2] = useState(false)
    const [viewingProject3, setView3] = useState(false)
    const [viewingProject4, setView4] = useState(false)


    // const [statep1, setStatep1] = useState('block');
    // const [statep2, setStatep2] = useState('block');
    // const [statep3, setStatep3] = useState('block');
    // const [statep4, setStatep4] = useState('block');


    const [position1, setPosition1] = useState({ x: 100, y: 100 });
    const [position2, setPosition2] = useState({ x: 150, y: 100 });
    const [position3, setPosition3] = useState({ x: 200, y: 100 });
    const [position4, setPosition4] = useState({ x: 250, y: 100 });

    const [dragging, setDragging] = useState(false);

    function restoreProject(popup) {
        switch (popup) {
            case 'project1':
                setView1(true);
                break;
            case 'project2':
                setView2(true);
                break;
            case 'project3':
                setView3(true);
                break;
            case 'project4':
                setView4(true);
                break;
            default:
                break;
        }
    }


    //exiting the desktop
    useEffect(() => {
        function stepBackFromComputer(back){
            if(back.key === 'b' || back.key === 'B'){
                setOnComputer(false)
                
            }
        }

        window.addEventListener('keydown', stepBackFromComputer)

        return() => {
            window.removeEventListener('keydown', stepBackFromComputer)
        }
    }, [setOnComputer])

    useEffect(() => {
        
    }, [])



    return(
        
        <>
           
            {onComputer && (
               
                <div 
                className="monitor_close_up">
            
                    <img src="" alt="Close up on Monitor"/>
                    
                    <div 
                    className="screen">

                        <div 
                        className="icons">

                                                                        {/* project 1 */}
                            <img
                            id="project1"
                            src="" 
                            alt="Project1" 
                            onDoubleClick={() => {
                                setView1(true)
                               
                                Popups.addPopUp('project1')
                            }}
                            draggable={false}
                            onPointerDown={(event) => {
                                setDragging(true);
                                event.currentTarget.setPointerCapture(event.pointerId);
                            }}
                            onPointerMove={(event) => {
                                if (dragging) {
                                    setPosition1({
                                        x: event.clientX - 50,
                                        y: event.clientY - 50
                                    });
                                }
                            }}
                            onPointerUp={() => setDragging(false)}
                            style={{
                                position: 'fixed',
                                left: position1.x,
                                top: position1.y,
                                width: '100px',
                                cursor: dragging ? 'grabbing' : 'grab',
                                touchAction: 'none',
                                userSelect: 'none'
                            }}/>
                               
                               
                                                                        {/* project 2 */}
                            <img
                            id="project2"
                            src="" 
                            alt="Project2" 
                            onDoubleClick={() => {
                                setView2(true)
                                Popups.addPopUp('project2')
                            }}
                            draggable={false}
                            onPointerDown={(event) => {
                                setDragging(true);
                                event.currentTarget.setPointerCapture(event.pointerId);
                            }}
                            onPointerMove={(event) => {
                                if (dragging) {
                                    setPosition2({
                                        x: event.clientX - 50,
                                        y: event.clientY - 50
                                    });
                                }
                            }}
                            onPointerUp={() => setDragging(false)}
                            style={{
                                position: 'fixed',
                                left: position2.x,
                                top: position2.y,
                                width: '100px',
                                cursor: dragging ? 'grabbing' : 'grab',
                                touchAction: 'none',
                                userSelect: 'none'
                            }}/>


                                                                        {/* project 3 */}
                            <img
                            id="project3"
                            src="" 
                            alt="Project3" 
                            onDoubleClick={() => {
                                setView3(true)
                               
                                Popups.addPopUp('project3')
                            }}
                            draggable={false}
                            onPointerDown={(event) => {
                                setDragging(true);
                                event.currentTarget.setPointerCapture(event.pointerId);
                            }}
                            onPointerMove={(event) => {
                                if (dragging) {
                                    setPosition3({
                                        x: event.clientX - 50,
                                        y: event.clientY - 50
                                    });
                                }
                            }}
                            onPointerUp={() => setDragging(false)}
                            style={{
                                position: 'fixed',
                                left: position3.x,
                                top: position3.y,
                                width: '100px',
                                cursor: dragging ? 'grabbing' : 'grab',
                                touchAction: 'none',
                                userSelect: 'none'
                            }}/>

                                                                        {/* project 4 */}
                            <img
                            id="project4"
                            src="" 
                            alt="Project4" 
                            onDoubleClick={() => {
                                setView4(true)
                               
                                Popups.addPopUp('project4')
                            }}
                            draggable={false}
                            onPointerDown={(event) => {
                                setDragging(true);
                                event.currentTarget.setPointerCapture(event.pointerId);
                            }}
                            onPointerMove={(event) => {
                                if (dragging) {
                                    setPosition4({
                                        x: event.clientX - 50,
                                        y: event.clientY - 50
                                    });
                                }
                            }}
                            onPointerUp={() => setDragging(false)}
                            style={{
                                position: 'fixed',
                                left: position4.x,
                                top: position4.y,
                                width: '100px',
                                cursor: dragging ? 'grabbing' : 'grab',
                                touchAction: 'none',
                                userSelect: 'none'
                            }}/>
                        </div>

                        {viewingProject1 && (
                            <Project1 
                            viewingProject1={viewingProject1} 
                            setView1={setView1} 
                           
                           

                            Popups={Popups}
                            />

                        )}

                        {viewingProject2 && (
                            <Project2 
                            viewingProject2={viewingProject2}
                            setView2={setView2}
                           
                          

                            Popups={Popups}
                            />
                        )}

                        {viewingProject3 && (
                            <Project3 
                            viewingProject3={viewingProject3} 
                            setView3={setView3} 

                            

                            Popups={Popups}
                            />
                        )}

                        {viewingProject4 && (
                            <Project4 
                            viewingProject4={viewingProject4} 
                            setView4={setView4} 


                            Popups={Popups}
                            />
                        )}

                        

                        <div
                        className="taskbar">

                           <div>

                            {Popups.taskbar_popups.map((popup, index) => (
                                <button
                                key={index}
                                type="button"
                                aria-label={`Restore ${popup}`}
                                onClick={() => restoreProject(popup)}>
                                    {popup}
                                </button>
                            ))}

                           </div>

                            <Clock/>

                        </div>

                    </div>

                </div>

            )}
               
        </>
    )
}