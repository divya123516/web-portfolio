import "./footer.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
const Footer = () => {

   useEffect(() => {
        AOS.init({
          duration: 1000,
          once: false,
          offset: 120,
        });
      }, []);
        return ( 
  <footer className="main-footer" data-aos="fade-up">
    <div className="footer-container">

        <div className="footer-brand">
            <h2 className="footer-logo">APEX<span>  EDITS</span></h2>
            <p className="brand-text">
                Premium video editing for brands, creators, and agencies who refuse to settle for average. Every frame, perfected.
            </p>
            <div className="social-icons">
                <a href="#" className="social-box"><span>📘</span></a>
                <a href="#" className="social-box"><span>📸</span></a>
                <a href="#" className="social-box"><span>▶️</span></a>
                <a href="#" className="social-box"><span>🐦</span></a>
                <a href="#" className="social-box"><span>💼</span></a>
            </div>
        </div>


        <div className="footer-links">
            <h3>NAVIGATION</h3>
            <ul>
                <li><a href="#hero">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#process">Process</a></li>
                <li><a href="#portfolio">Portfolio</a></li>
            </ul>
        </div>

   
        <div className="footer-links">
            <h3>SERVICES</h3>
            <ul>
                <li><a href="#services">YouTube Editing</a></li>
                <li><a href="#services">Reels & TikTok</a></li>
                <li><a href="#services">Brand Films</a></li>
                <li><a href="#services">Color Grading</a></li>
                <li><a href="#services">Motion Graphics</a></li>
            </ul>
        </div>

    
        <div className="footer-links">
            <h3>LEGAL</h3>
            <ul>
                <li><a href="#hero">Privacy Policy</a></li>
                <li><a href="#">Terms of Service</a></li>
                <li><a href="#">Refund Policy</a></li>
                <li><a href="#faq">FAQ</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </div>
    </div>


    <div className="footer-bottom">
        <div className="bottom-container">
            <p>&copy; 2025 <span className="highlight">APEX EDITS.</span> All rights reserved. Built with ❤️ for creators.</p>
            <p className="designer-credit">Designed for <span className="highlight">Alex Rivera</span> — Premium Video Edits</p>
        </div>

    </div>
</footer>
        );
    }

export default Footer;