import "./contact.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
const Contact = () => {
     useEffect(() => {
          AOS.init({
            duration: 1000,
            once: false,
            offset: 120,
          });
        }, []);
        return ( 
<section className="contact-section" id="contact" data-aos="fade-up">
    <div className="container">

        <div className="contact-info">
            <div className="subtitle">
                <span className="line"> ---GET IN TOUCH  </span> </div>
            <h1>LET'S CREATE SOMETHING <span className="highlight">EPIC</span></h1>
            <p className="description">
                Ready to elevate your content? Drop me a message and I'll get back to you within 24 hours. Let's discuss your project and make it extraordinary.
            </p>

            <div className="info-items">
                <div className="info-item">
                    <div className="icon-box">📧</div>
                    <div>
                        <label>EMAIL</label>
                        <a href="mailto:alex@apexedits.com">alex@apexedits.com</a>
                    </div>
                </div>
                <div className="info-item">
                    <div className="icon-box">📱</div>
                    <div>
                        <label>WHATSAPP</label>
                        <p>+1 (310) 555-0198</p>
                    </div>
                </div>
                <div className="info-item">
                    <div className="icon-box">🕒</div>
                    <div>
                        <label>RESPONSE TIME</label>
                        <p>Within 24 hours (usually faster)</p>
                    </div>
                </div>
                <div className="info-item">
                    <div className="icon-box">🌍</div>
                    <div>
                        <label>WORKING WITH</label>
                        <p>Clients Worldwide — All Time Zones</p>
                    </div>
                </div>
            </div>
        </div>


        <div className="contact-form-container">
            <form className="contact-form">
                <div className="form-row">
                    <div className="input-group">
                        <label>YOUR NAME</label>
                        <input type="text" placeholder="John Smith"/>
                    </div>
                    <div className="input-group">
                        <label>EMAIL ADDRESS</label>
                        <input type="email" placeholder="john@example.com"/>
                    </div>
                </div>

                <div className="form-row">
                    <div className="input-group">
                        <label>SERVICE NEEDED</label>
                        <select>
                            <option>Select a service</option>
                            <option>Video Editing</option>
                            <option>Content Strategy</option>
                        </select>
                    </div>
                    <div className="input-group">
                        <label>BUDGET RANGE</label>
                        <select>
                            <option>Select budget</option>
                            <option>$500 - $1000</option>
                            <option>$1000+</option>
                        </select>
                    </div>
                </div>

                <div className="input-group">
                    <label>PROJECT DETAILS</label>
                    <textarea placeholder="Tell me about your project, timeline, platform, and any specific requirements..."></textarea>
                </div>

                <button type="submit" className="submit-btn">
                    SEND MESSAGE <span>✦</span>
                </button>
                <p className="form-footer">I respond within 24 hours. No spam, no BS — just a real conversation about your project.</p>
            </form>
        </div>
    </div>
</section>
  );
}

export default Contact;