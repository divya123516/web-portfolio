import "./faq.css";

import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const Faq = () => {

     useEffect(() => {
          AOS.init({
            duration: 1000,
            once: false,
            offset: 120,
          });
        }, []);

        return ( 
<div className="container" id="faq" data-aos="fade-up">
    <div className="faq-header" data-aos="fade-up">
        <span>FAQ</span>
        <h1>Frequently Asked <span>Questions</span></h1>
    </div>

    <div className="faq-grid" data-aos="fade-up">

        <details>
            <summary>
                How do I send you my footage?
                <div className="icon"></div>
            </summary>
            <div className="content" data-aos="fade-up">
                You can share footage via Google Drive, Dropbox, WeTransfer, or Frame.io. I accept all major video formats including MP4, MOV, AVI, R3D, and BRAW. For large files, I recommend WeTransfer or a shared Drive folder.
            </div>
        </details>


        <details>
            <summary>
                How many revisions do I get?
                <div className="icon"></div>
            </summary>
            <div className="content" data-aos="fade-up">
                Most packages include 2-3 rounds of revisions to ensure the final product matches your vision perfectly.
            </div>
        </details>


        <details>
            <summary>
                What's your turnaround time?
                <div className="icon"></div>
            </summary>
            <div className="content" data-aos="fade-up">
                Standard delivery is usually 3-5 business days depending on the complexity of the project.
            </div>
        </details>


        <details>
            <summary>
                Do you keep the project files?
                <div className="icon"></div>
            </summary>
            <div className="content" data-aos="fade-up">
                Yes, I archive project files for 6 months in case you need future updates or minor changes.
            </div>
        </details>


        <details>
            <summary>
                Do you work with content creators?
                <div className="icon"></div>
            </summary>
            <div className="content" data-aos="fade-up">
                Absolutely! I specialize in editing for YouTubers, Streamers, and TikTok creators.
            </div>
        </details>


        <details>
            <summary>
                Can you add subtitles and captions?
                <div className="icon"></div>
            </summary>
            <div className="content" data-aos="fade-up">
                Yes, I can provide burned-in captions or .SRT files in various styles (Alex Hormozi style, clean minimal, etc).
            </div>
        </details>

         <details>
            <summary>
                Can you add subtitles and captions?
                <div className="icon"></div>
            </summary>
            <div className="content" data-aos="fade-up">
                Yes, I can provide burned-in captions or .SRT files in various styles (Alex Hormozi style, clean minimal, etc).
            </div>
        </details>

         <details>
            <summary>
                Can you add subtitles and captions?
                <div className="icon"></div>
            </summary>
            <div className="content" data-aos="fade-up">
                Yes, I can provide burned-in captions or .SRT files in various styles (Alex Hormozi style, clean minimal, etc).
            </div>
        </details>
        
    </div>
</div>
        );
    }

export default Faq;