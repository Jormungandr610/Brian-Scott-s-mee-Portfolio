
export default function Monitor({onComputer, setOnComputer}){

    return (
        <>

            {!onComputer && (
                <div
                className="monitor" 
                onClick={() => { 
                    setOnComputer(true)
                }}>
                    <img src="" alt="Computer"/>
                </div>
            )}
            
        </>

    )
}






