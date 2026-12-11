

export default function Project3({setView3, Popups}){
    return(
        <div 
        className="project-page">

            <div
            className="exitingbuttons">

                <button
                className="minimizeproject"
                onClick={() =>
                    setView3(false)
                    }>
                        -
                </button>

                <button
                className="exitproject"
                onClick={() => {
                    setView3(false)
                    Popups.removePopUp('project3')
                    }}>
                        X
                </button>

            </div>

            <div 
            className="contentbox">

                <div
                className="titlebar">

                    <h2>Title</h2>

                    <a 
                    href="">
                        <button>Documention</button>
                    </a>

                    <a
                    href="">
                        <button>Code</button>
                    </a>

                </div>

                <div 
                className="sidescroll">

                    <video
                    className="trailer"
                    src=""
                    autoPlay
                    loop
                    />

                    <img
                    className="screenshot1"
                    src=""
                    alt=""
                    />

                    <img
                    className="screenshot2"
                    src=""
                    alt=""
                    />

                    <img
                    className="screenshot3"
                    src=""
                    alt=""
                    />

                    <img
                    className="screenshot4"
                    src=""
                    alt=""
                    />

                    <img
                    className="screenshot5"
                    src=""
                    alt=""
                    />

                </div>

                <div
                className="rating">
                    
                    <img
                    src=""
                    alt=""
                    />

                    <p>(Success after publish)</p>

                </div>

                <div
                className="description">

                    <img
                    src=""
                    alt=""
                    />

                    <div
                    className="descriptionTXT">

                    <p>Description</p>

                    <h6>Applacation Type</h6>
                    <p></p>

                    <h6>Published Date</h6>
                    <p></p>
                    </div>

                </div>

                <div
                className="launch">
                    <a
                    href="">
                        <button>Launch title's site</button>
                    </a>
                        
                </div>

                <div
                className="conception">

                    <h3>Process of Creation</h3>
                    <p></p>

                </div>

            </div>

        </div>
    )
}