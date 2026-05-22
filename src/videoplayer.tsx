import { useParams, useNavigate } from "react-router-dom";
import "./videoplayer.css";

const VideoPlayer = () => {
  const { videoId } = useParams<{ videoId: string }>();
  const navigate = useNavigate();

  const video = videoId ? decodeURIComponent(videoId) : null;

  return (
    <div className="player-container">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <span className="back-arrow">&#8592;</span>
        <span className="back-text">Back</span>
      </button>

      <div className="video-wrapper">
        {video ? (
          <video
            className="main-video"
            src={video}
            controls
            autoPlay
          />
        ) : (
          <p style={{ color: "#fff" }}>No video found.</p>
        )}
      </div>
    </div>
  );
};

export default VideoPlayer;