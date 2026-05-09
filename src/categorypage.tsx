import { useNavigate } from "react-router-dom";
import "./categorypage.css";

const videos = [
  {
    id: 1,
    thumbnail: "/videos/thumb1.jpeg",
    video: "/videos/video.mp4",
  },
  {
    id: 2,
    thumbnail: "/videos/thumb1.jpeg",
    video: "/videos/video.mp4",
  },
  {
    id: 3,
    thumbnail: "/videos/thumb1.jpeg",
    video: "/videos/video.mp4",
  },
  {
    id: 2,
    thumbnail: "/videos/thumb1.jpeg",
    video: "/videos/video.mp4",
  },
];

const CategoryPage = () => {
  const navigate = useNavigate();

  return (
    <div className="video-grid">
      {videos.map((item) => (
        <div
          key={item.id}
          className="video-card"
          onClick={() =>
            navigate("/player", {
              state: { video: item.video },
            })
          }
        >
          <img src={item.thumbnail} alt="" />

          <div className="play-btn">▶</div>
        </div>
      ))}
    </div>
  );
};

export default CategoryPage;