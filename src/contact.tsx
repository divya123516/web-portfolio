import { useNavigate } from "react-router-dom"; // 1. Import Navigate
import { useState } from "react";
import "./contact.css";

const Contact = () => {
    const navigate = useNavigate(); // 2. Initialize the navigate function
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        service: "",
        budget: "",
        details: ""
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        // Create email message from form data
        const recipientEmail = "divyaharyana860@gmail.com"; // Update this to your real email address
        const subject = `New Project Inquiry from ${formData.name}`;
        const body = `Name: ${formData.name}\nEmail: ${formData.email}\nService Needed: ${formData.service}\nBudget: ${formData.budget}\n\nProject Details:\n${formData.details}`;

        const mailtoLink = `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        window.location.href = mailtoLink;
        
        console.log("Message opened in email client!");
        
        setFormData({
            name: "",
            email: "",
            service: "",
            budget: "",
            details: ""
        });
        
        setTimeout(() => {
            navigate("/message-sent");
        }, 500);
    };
     
    return ( 
        <section className="contact-section" id="contact" >
            <div className="container">

                <div className="contact-info">
                    <div className="subtitle">
                        <span className="line"> ---GET IN TOUCH  </span> 
                    </div>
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
                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-row">
                            <div className="input-group">
                                <label>YOUR NAME</label>
                                <input 
                                    type="text" 
                                    name="name"
                                    placeholder="John Smith" 
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    required 
                                />
                            </div>
                            <div className="input-group">
                                <label>EMAIL ADDRESS</label>
                                <input 
                                    type="email" 
                                    name="email"
                                    placeholder="john@example.com" 
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    required 
                                />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="input-group">
                                <label>SERVICE NEEDED</label>
                                <select 
                                    name="service"
                                    value={formData.service}
                                    onChange={handleInputChange}
                                    required
                                >
                                    <option value="">Select a service</option>
                                    <option>Video Editing</option>
                                    <option>Content Strategy</option>
                                </select>
                            </div>
                            <div className="input-group">
                                <label>BUDGET RANGE</label>
                                <select 
                                    name="budget"
                                    value={formData.budget}
                                    onChange={handleInputChange}
                                    required
                                >
                                    <option value="">Select budget</option>
                                    <option>$500 - $1000</option>
                                    <option>$1000+</option>
                                </select>
                            </div>
                        </div>

                        <div className="input-group">
                            <label>PROJECT DETAILS</label>
                            <textarea 
                                name="details"
                                placeholder="Tell me about your project, timeline, platform, and any specific requirements..." 
                                value={formData.details}
                                onChange={handleInputChange}
                                required
                            ></textarea>
                        </div>

                        {/* 5. Changed from <a> to <button type="submit"> */}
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