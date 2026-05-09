import "./about.css";
import edit from "./edit.jpg";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";


const About = () => {

  useEffect(() => {
  AOS.init({
    duration: 1200,
    easing: "ease-out-cubic",
    once: true,
  });
}, []);

  return (
    <section className="about" id="about" data-aos="zoom-in">

      {/* LEFT */}
      <div className="about-left">
        <div className="about-label">--- About Me</div>
        <h1 className="edit-behind">THE EDITOR BEHIND <span>THE MAGIC</span></h1>
        <div className="edit-img">
          <img src={edit} alt="edit" className="img" />
        </div>
      </div>

      <div className="about-right">
    
    <span className="label">— STORY</span>

    <h1>
      HI, I'M <span>ALEX RIVERA</span>----
    </h1>

    <p>
      I'm a professional video editor with 6+ years of experience crafting compelling visual narratives for brands, YouTubers, agencies, and independent filmmakers worldwide.
    </p>

    <p>
      From fast-paced social media reels to cinematic brand films, I bring technical expertise and creative vision to every frame.
    </p>

    <p>
      I believe every video tells a story — my job is to make sure yours is unforgettable.
    </p>

    <p>
      Based in Los Angeles, working globally. Fast turnarounds, clear communication, and results that exceed expectations every single time.
    </p>


    <div className="skills">
      <div>• Adobe Premiere Pro</div>
      <div>• After Effects</div>
      <div>• DaVinci Resolve</div>
      <div>• Color Grading</div>
      <div>• Motion Graphics</div>
      <div>• Sound Design</div>
    </div>
</div>

    </section>
  );
};

export default About;