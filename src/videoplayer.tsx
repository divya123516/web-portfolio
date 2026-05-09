import { useLocation, useNavigate } from "react-router-dom";
import "./videoplayer.css";

const VideoPlayer = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const video = location.state?.video;

  return (
    <div className="player-container">

      <button
        className="back-btn"
        onClick={() => navigate(-1)}
      >
        Back
      </button>

      <div className="video-wrapper">
        <video
          className="main-video"
          src={video}
          controls
          autoPlay
        />
      </div>

    </div>
  );
};

export default VideoPlayer;