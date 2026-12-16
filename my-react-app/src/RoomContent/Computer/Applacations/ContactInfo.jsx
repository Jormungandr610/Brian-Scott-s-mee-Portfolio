
import CopyButton from './CopyText.jsx'

export default function ContactInfo({setViewContact, Popups}) {



    return (

        <div
        className="contact-info-page">

            <div
            className="exitingbuttons">

                <button
                className="minimizeproject"
                onClick={() =>
                    setViewContact(false)
                    }>
                        -
                </button>

                <button
                className="exitproject"
                onClick={() => {
                    setViewContact(false)
                    Popups.removePopUp('contactinfo')
                    }}>
                        X
                </button>

            </div>

            <div
            className="contentbox">

                <div
                className="allcontactboxes">

                    <div
                    className="emailbox">

                        <h3>Email</h3>

                        <a 
                        href="">
                            gmail@gmail.com
                        </a>

                        <CopyButton
                        text="Press to copy!!"
                        />


                    </div>

                    <div
                    className="phonebox">

                        <h3>Phone</h3>

                        <a 
                        href="">
                            12345678765
                        </a>

                        <CopyButton
                        text="Press to copy!!"
                        />

                    </div>

                    <div
                    className="linkedinbox">

                        <h3>Linkedin</h3>

                        <a 
                        href="">
                            Melinkin
                        </a>

                        <CopyButton
                        text="Press to copy!!"
                        />

                    </div>

                </div>

            </div>

        </div>

    )
}