
import { useState } from 'react';

export default function EducationCardSetup({title, explanation}) {

    const [explainBaseCamp, setexplainBaseCamp] = useState(false);

    return (

      <div 
      className='education-card'>

            <h4>{title}</h4>

            <button
            aria-expanded={explainBaseCamp}
            onClick={() => setexplainBaseCamp(!explainBaseCamp)}>

                Explanation

            </button>

            <div
            className="education-explanation">

                {explainBaseCamp && (
                    <p
                    style={{
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word'}}>

                        {explanation}

                    </p>
                )}

            </div>

        </div>
    );
}