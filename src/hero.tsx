import "./hero.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const Hero = () => {

  useEffect(() => {
  AOS.init({
    duration: 1200,
    easing: "ease-out-cubic",
    once: true,
  });
}, []);

  return (
     <div className="scene" id="scene" data-aos="fade-right">

    <div className="grid-floor"></div>
    <div className="grid-wall"></div>
    <div className="glow-orb yellow"></div>
    <div className="glow-orb blue"></div>
    <div className="glow-orb accent"></div>

    <div className="hero-3d" id="hero3d">

     
      <div className="hero-content">

        <div className="badge">
          <span className="badge-dot"></span>
          New Era 2025
        </div>

        <div className="title-wrap">
          <div className="title">
            <span className="t-white">Design</span>
            <span className="t-yellow">Beyond</span>
            <span className="t-outline">Limits</span>
          </div>
        </div>

        <p className="description">
          We build immersive digital experiences that push the boundaries of what's possible.
          From concept to execution, every pixel tells a story worth telling.
        </p>

        <div className="stats">
          <div className="stat-item">
            <span className="stat-number">12K+</span>
            <span className="stat-label">Projects</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">98%</span>
            <span className="stat-label">Satisfied</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">7yr</span>
            <span className="stat-label">Experience</span>
          </div>
        </div>

        <div className="buttons">
          <a href="#contact" className="btn-primary">Get Started →</a>
          <a href="#portfolio" className="btn-secondary">View Work</a>
        </div>

      </div>

      
      <div className="hero-img-wrap" id="cardWrap">

        <div className="card-shadow-3"></div>
        <div className="card-shadow-2"></div>
        <div className="card-shadow-1"></div>

        <div className="img-card">

          <div className="card-glow"></div>
          <div className="scanlines"></div>
          <div className="scan-line"></div>

          <div className="cc tl"></div>
          <div className="cc tr"></div>
          <div className="cc bl"></div>
          <div className="cc br"></div>

          <div className="art-canvas">
            <div className="ring ring-1"></div>
            <div className="ring ring-2"></div>
            <div className="ring ring-3"></div>
            <div className="ring ring-4"></div>
            <div className="orbit-dot od-1"></div>
            <div className="orbit-dot od-2"></div>
            <div className="orbit-dot od-3"></div>
            <div className="orbit-dot od-4"></div>
            <div className="core-ring"></div>
            <div className="core"></div>
          </div>

          <div className="card-footer">
            <div className="card-status">
              <span className="status-dot"></span>
              System Active
            </div>
            <div className="card-id">VER-3D-01</div>
          </div>

        </div>
      </div>

    </div>
  </div>

  );
};

export default Hero;