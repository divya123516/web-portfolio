import "./feedback.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const Feedback = () => {

   useEffect(() => {
        AOS.init({
          duration: 1000,
          once: false,
          offset: 120,
        });
      }, []);

        return ( 
            <section className="cr-section" id="feedback" data-aos="fade-up">
  <div className="cr-container">

    <p className="cr-subtitle">— CLIENT LOVE</p>
    <h1 className="cr-title">WHAT CLIENTS <span>SAY</span></h1>

    <div className="cr-grid">

      <div className="cr-card">
        <div className="cr-stars">★★★★★</div>
        <p className="cr-text">
          Alex completely transformed my channel. My watch time doubled in 60 days. The quality, communication, and delivery speed are unmatched. He's the only editor I'll ever use.
        </p>
        <div className="cr-user">
          <div className="cr-avatar">JM</div>
          <div>
            <h4 className="cr-name">James Mitchell</h4>
            <span className="cr-role">YouTuber • 2.1M Subscribers</span>
          </div>
        </div>
      </div>

      <div className="cr-card">
        <div className="cr-stars">★★★★★</div>
        <p className="cr-text">
          Our brand film exceeded every expectation. The color grading alone was worth every penny. Our CEO cried watching the final cut — that's how good it was. Absolute legend.
        </p>
        <div className="cr-user">
          <div className="cr-avatar">SR</div>
          <div>
            <h4 className="cr-name">Sarah Rodriguez</h4>
            <span className="cr-role">CMO • TechFlow Inc.</span>
          </div>
        </div>
      </div>

      <div className="cr-card">
        <div className="cr-stars">★★★★★</div>
        <p className="cr-text">
          Hired Alex for 30 Reels in one month. Every single one was viral-ready. Two hit 500K+ views. The ROI from my content has been incredible. Fast, talented, professional.
        </p>
        <div className="cr-user">
          <div className="cr-avatar">DP</div>
          <div>
            <h4 className="cr-name">David Park</h4>
            <span className="cr-role">Fitness Creator</span>
          </div>
        </div>
      </div>

       <div className="cr-card">
        <div className="cr-stars">★★★★★</div>
        <p className="cr-text">
          Hired Alex for 30 Reels in one month. Every single one was viral-ready. Two hit 500K+ views. The ROI from my content has been incredible. Fast, talented, professional.
        </p>
        <div className="cr-user">
          <div className="cr-avatar">DP</div>
          <div>
            <h4 className="cr-name">David Park</h4>
            <span className="cr-role">Fitness Creator</span>
          </div>
        </div>
      </div>

       <div className="cr-card">
        <div className="cr-stars">★★★★★</div>
        <p className="cr-text">
          Hired Alex for 30 Reels in one month. Every single one was viral-ready. Two hit 500K+ views. The ROI from my content has been incredible. Fast, talented, professional.
        </p>
        <div className="cr-user">
          <div className="cr-avatar">DP</div>
          <div>
            <h4 className="cr-name">David Park</h4>
            <span className="cr-role">Fitness Creator</span>
          </div>
        </div>
      </div>

       <div className="cr-card">
        <div className="cr-stars">★★★★★</div>
        <p className="cr-text">
          Hired Alex for 30 Reels in one month. Every single one was viral-ready. Two hit 500K+ views. The ROI from my content has been incredible. Fast, talented, professional.
        </p>
        <div className="cr-user">
          <div className="cr-avatar">DP</div>
          <div>
            <h4 className="cr-name">David Park</h4>
            <span className="cr-role">Fitness Creator</span>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>
        );
}

export default Feedback;