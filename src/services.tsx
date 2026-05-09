import "./services.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const Services = () => {

  useEffect(() => {
  AOS.init({
    duration: 1000,
    once: false,
    offset: 120,
  });
}, []);
    return (
        <section className="services" id="services" data-aos="fade-up">

  <div className="services-header" data-aos="fade-up">
    <span className="label">— WHAT I DO</span>
    <h1>
      <span className="white">EDITING</span>
      <span className="yellow">SERVICE</span>
    </h1>
    <p>
      Every project is unique. Here's what I bring to the table — crafted with
      precision, delivered with passion.
    </p>
  </div>

  <div className="services-grid" data-aos="fade-up">

    <div className="service-card">
      <span className="number">01</span>
      <h3>YOUTUBE VIDEOS</h3>
      <p>Engaging edits optimized for watch time and retention.</p>
    </div>

    <div className="service-card">
      <span className="number">02</span>
      <h3>SHORT-FORM REELS</h3>
      <p>Viral-ready Instagram Reels, TikToks, and YouTube Shorts.</p>
    </div>

    <div className="service-card">
      <span className="number">03</span>
      <h3>BRAND FILMS</h3>
      <p>Cinematic brand stories that connect emotionally.</p>
    </div>

    <div className="service-card">
      <span className="number">04</span>
      <h3>COURSE & PODCAST</h3>
      <p>Clean edits for courses, webinars, and podcasts.</p>
    </div>

    <div className="service-card">
      <span className="number">05</span>
      <h3>COLOR GRADING</h3>
      <p>Hollywood-level grading for cinematic visuals.</p>
    </div>

    <div className="service-card">
      <span className="number">06</span>
      <h3>MOTION GRAPHICS</h3>
      <p>Custom animations and visual effects.</p>
    </div>

  </div>

</section>
    );
}


export default Services;