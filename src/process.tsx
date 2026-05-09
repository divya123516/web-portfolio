import "./process.css";

import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const Process = () => {

    useEffect(() => {
      AOS.init({
        duration: 1000,
        once: false,
        offset: 120,
      });
    }, []);
        
    return (
        <section className="process" id="process" data-aos="fade-up">

  <div className="process-header">
    <span className="label">— HOW IT WORKS</span>
    <h1>
      <span className="white">MY CREATIVE </span>
      <span className="yellow">PROCESS</span>
    </h1>
    <p>
      A seamless workflow designed for zero stress and maximum results.
      Here's exactly how we work together.
    </p>
  </div>

  <div className="timeline" data-aos="fade-up">

    <div className="step">
      <div className="step-number">01</div>
      <div className="step-content">
        <h3>DISCOVERY CALL</h3>
        <p>We kick off with a 15-minute call to understand your vision, goals, and requirements.</p>
      </div>
    </div>

    <div className="step">
      <div className="step-number">02</div>
      <div className="step-content">
        <h3>QUOTE & AGREEMENT</h3>
        <p>I send a detailed proposal with pricing, timeline, and deliverables.</p>
      </div>
    </div>

    <div className="step">
      <div className="step-number">03</div>
      <div className="step-content">
        <h3>FOOTAGE TRANSFER</h3>
        <p>You upload your assets via Drive, Dropbox, or WeTransfer.</p>
      </div>
    </div>

     <div className="step">
      <div className="step-number">04</div>
      <div className="step-content">
        <h3>Editing & Review</h3>
        <p>I deliver the first cut within the agreed timeline. You review and provide feedback — included revisions ensure we nail it. Final export in your preferred format and resolution.</p>
      </div>
    </div>

     <div className="step">
      <div className="step-number">05</div>
      <div className="step-content">
        <h3>Final Delivery</h3>
        <p>Your polished final file is delivered via cloud link. Full project files are archived for 30 days in case you need changes. Happy clients get a loyalty discount on the next project!</p>
      </div>
    </div>

  </div>

</section>
    );
}

export default Process;