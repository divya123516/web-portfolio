import "./pricing.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const Pricing = () => {


        useEffect(() => {
          AOS.init({
            duration: 1000,
            once: false,
            offset: 120,
          });
        }, []);

        return (
<div>
    <section className="pricing" id="pricing" data-aos="fade-up">
        <div className="pricing-label">Investment</div>
        <h1>Simple <span>Pricing</span></h1>
        <p>Transparent pricing with no hidden fees. Every package includes my full creative attention and professional delivery.</p>
    </section>

    <div className="grid" id="pricing">
       
        <div className="pricing-card" data-aos="fade-up">
            <div className="status-dot"></div>
            <div className="plan-title">Starter</div>
            <h2 className="price"><span>$</span>149</h2>
            <p className="sub-text">Per video / up to 10 min</p>
            <ul className="features">
                <li className="included">Basic Cut & Assembly</li>
                <li className="included">Color Correction</li>
                <li className="included">Background Music</li>
                <li className="included">2 Revisions</li>
                <li className="included">5-Day Turnaround</li>
                <li className="excluded">Custom Graphics</li>
                <li className="excluded">Sound Design</li>
            </ul>
            <a href="#contact" className="btn">Get Started</a>
        </div>

       
        <div className="pricing-card highlight" data-aos="fade-up">
            <div className="badge">Most Popular</div>
            <div className="plan-title">Professional</div>
            <h2 className="price"><span>$</span>399</h2>
            <p className="sub-text">Per video / up to 30 min</p>
            <ul className="features">
                <li className="included">Advanced Editing</li>
                <li className="included">Cinematic Color Grade</li>
                <li className="included">Custom Music & SFX</li>
                <li className="included">Motion Graphics</li>
                <li className="included">3-Day Turnaround</li>
                <li className="included">Unlimited Revisions</li>
                <li className="included">Source Files Included</li>
            </ul>
            <a href="#contact" className="btn btn-main">Get Started</a>
        </div>

        
        <div className="pricing-card" data-aos="fade-up">
            <div className="plan-title">Agency</div>
            <h2 className="price"><span>$</span>999</h2>
            <p className="sub-text">Monthly retainer / 10 videos</p>
            <ul className="features">
                <li className="included">Dedicated Editor</li>
                <li className="included">All Video Types</li>
                <li className="included">Rush Delivery Available</li>
                <li className="included">Brand Style Guide</li>
                <li className="included">Priority Support 24/7</li>
                <li className="included">Unlimited Revisions</li>
                <li className="included">Monthly Strategy Call</li>
            </ul>
            <a href="#contact" className="btn">Let's Talk</a>
        </div>
</div>
</div>
        );
}

export default Pricing;