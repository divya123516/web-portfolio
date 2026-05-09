import { useNavigate } from "react-router-dom";
import "./portfolio.css";

import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";


const Portfolio = () => {

      useEffect(() => {
      AOS.init({
        duration: 1200,
        easing: "ease-out-cubic",
        once: true,
      });
    }, []);
    
        const navigate = useNavigate();

    return ( 
<section className="portfolio-section" id="portfolio" data-aos="zoom-in">
        <div className="header">
            <h1>Our <span>Portfolio</span></h1>
            <p>Discover the stories we've brought to life. From viral YouTube content to stunning wedding films, every project showcases our commitment to excellence.</p>
            <button className="btn-main">All Projects</button>
        </div>

        <div className="portfolio-grid">
           
            <div className="card" onClick={() => navigate("/category/shorts")}>
                <div className="card-img img-1"></div>
                <div className="card-content">
                    <h3>Shorts / Reels</h3>
                    <p>Shorts / Reels video editor available</p>
                    <span className="tag">shorts</span>
                </div>
            </div>

          <div className="card" onClick={() => navigate("/category/documentary")}>
                <div className="card-img img-2"></div>
                <div className="card-content">
                    <h3>Documentary</h3>
                    <p>Documentary video editor available</p>
                    <span className="tag">documentary</span>
                </div>
            </div>


            <div className="card" onClick={() => navigate("/category/wedding")}>
                <div className="card-img img-3"></div>
                <div className="card-content">
                    <h3>Wedding, Invitation & Party</h3>
                    <p>Wedding, Invitation & Party video editor available</p>
                    <span className="tag">wedding</span>
                </div>
            </div>

        
        </div>
    </section>
    );
}

export default Portfolio;