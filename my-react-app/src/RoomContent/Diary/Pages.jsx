


import * as PageImgs from './PageImgs'

export default function Pages() {


    

    return (

        <div
        className="diary-pages">

            <img
            src={PageImgs.DiaryCover}
            alt="Diary"
            />

            <div
            id='page-1'
            className="diary-page-left">
                

                <div
                className="turn-page-left">
                    
                </div>

            </div>

            <div
            id='page-2'
            className="diary-page-right">
                

                <div
                className="turn-page-right">

                </div>

            </div>

        </div>
    );
}