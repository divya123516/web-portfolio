
import './message.css';

const Message = () => {
  return (
    <div className="page-wrapper" id='message'>
      <div className="background-overlay"></div>

      <main className="confirmation-card">
        {/* Corner Accents */}
        <div className="corner top-left"></div>
        <div className="corner top-right"></div>
        <div className="corner bottom-left"></div>
        <div className="corner bottom-right"></div>

        <div className="content">
          <div className="icon-circle">
            <span className="checkmark">✓</span>
          </div>

          <p className="status-label">● TRANSMISSION COMPLETE</p>

          <h1 className="main-title">
            Message <br /> <span className="glow-text">Sent!</span>
          </h1>

          <p className="description">
            Your message has been successfully delivered. I'll get back to you within 24 hours. Stay tuned!
          </p>

          <button onClick={() => window.history.back()} className="go-back-btn">
            <span className="arrow">←</span> GO BACK
          </button>

          <div className="footer-labels">
            ● DELIVERED · ENCRYPTED · SECURE
          </div>
        </div>
      </main>
    </div>
  );
};

export default Message;