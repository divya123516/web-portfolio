import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./categorypage.css";

const categoryData: Record<
  string,
  {
    title: string;
    description: string;
    videos: Array<{ id: number; thumbnail: string; videoUrl: string }>;
  }
> = {
  shorts: {
    title: "Shorts & Reels",
    description: "Fast-paced short videos and reels that show quick storytelling, motion, and energy.",
    videos: [
      {
    id: 1,
    thumbnail: "https://img.youtube.com/vi/K1Uc52jzFIQ/maxresdefault.jpg",
    videoUrl: "https://res.cloudinary.com/dfxo9qopg/video/upload/q_auto/f_auto/v1779245421/Promises_Stripped_-_Live_with_the_Band___Iqlipse_Nova_480p_ndgafm.mp4",
  },
      {
        id: 2,
    thumbnail: "https://img.youtube.com/vi/K1Uc52jzFIQ/maxresdefault.jpg",
        videoUrl: "https://res.cloudinary.com/dfxo9qopg/video/upload/q_auto/f_auto/v1779250020/video_fdcm48.mp4",
      },
      {
        id: 3,
        thumbnail: "https://res.cloudinary.com/demo/image/upload/q_auto,f_auto,w_600,h_400,c_fill/sample.jpg",
        videoUrl: "https://res.cloudinary.com/demo/video/upload/q_auto,f_auto/goldenretriever.mp4",
      },
      {
        id: 4,
        thumbnail: "https://res.cloudinary.com/demo/image/upload/q_auto,f_auto,w_600,h_400,c_fill/sample.jpg",
        videoUrl: "https://res.cloudinary.com/demo/video/upload/q_auto,f_auto/sample.mp4",
      },
    ],
  },
  documentary: {
    title: "Documentary Projects",
    description: "Long-form documentary footage with cinematic pacing, interviews, and storytelling.",
    videos: [
      {
        id: 1,
        thumbnail: "https://res.cloudinary.com/demo/image/upload/q_auto,f_auto,w_600,h_400,c_fill/sample.jpg",
        videoUrl: "https://res.cloudinary.com/demo/video/upload/q_auto,f_auto/ElephantsDream.mp4",
      },
      {
        id: 2,
        thumbnail: "https://res.cloudinary.com/demo/image/upload/q_auto,f_auto,w_600,h_400,c_fill/sample.jpg",
        videoUrl: "https://res.cloudinary.com/demo/video/upload/q_auto,f_auto/Sintel.mp4",
      },
      {
        id: 3,
        thumbnail: "https://res.cloudinary.com/demo/image/upload/q_auto,f_auto,w_600,h_400,c_fill/sample.jpg",
        videoUrl: "https://res.cloudinary.com/demo/video/upload/q_auto,f_auto/TearsOfSteel.mp4",
      },
      {
        id: 4,
        thumbnail: "https://res.cloudinary.com/demo/image/upload/q_auto,f_auto,w_600,h_400,c_fill/sample.jpg",
        videoUrl: "https://res.cloudinary.com/demo/video/upload/q_auto,f_auto/VolkswagenGTIReview.mp4",
      },
    ],
  },
  wedding: {
    title: "Wedding Films",
    description: "Romantic and joyful wedding videos, invitation reels, and celebration highlights.",
    videos: [
      {
        id: 1,
        thumbnail: "https://res.cloudinary.com/demo/image/upload/q_auto,f_auto,w_600,h_400,c_fill/sample.jpg",
        videoUrl: "https://res.cloudinary.com/demo/video/upload/q_auto,f_auto/BigBuckBunny.mp4",
      },
      {
        id: 2,
        thumbnail: "https://res.cloudinary.com/demo/image/upload/q_auto,f_auto,w_600,h_400,c_fill/sample.jpg",
        videoUrl: "https://res.cloudinary.com/demo/video/upload/q_auto,f_auto/WeAreGoingOnBullrun.mp4",
      },
      {
        id: 3,
        thumbnail: "https://res.cloudinary.com/demo/image/upload/q_auto,f_auto,w_600,h_400,c_fill/sample.jpg",
        videoUrl: "https://res.cloudinary.com/demo/video/upload/q_auto,f_auto/ForBiggerEscapes.mp4",
      },
      {
        id: 4,
        thumbnail: "https://res.cloudinary.com/demo/image/upload/q_auto,f_auto,w_600,h_400,c_fill/sample.jpg",
        videoUrl: "https://res.cloudinary.com/demo/video/upload/q_auto,f_auto/ForBiggerBlazes.mp4",
      },
    ],
  },
};


const CategoryPage = () => {
  const { type } = useParams<{ type: string }>();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [type]);

  const category = type ? categoryData[type] : undefined;
  const videos = category?.videos ?? [];

  const openVideo = (videoUrl: string) => {
    const encoded = encodeURIComponent(videoUrl);
    navigate(`/player/${encoded}`);
  };

  return (
    <div className="category-page">
      {videos.length > 0 ? (
        <div className="video-grid">
          {videos.map((item) => (
            <div
              key={item.id}
              className="video-card"
              onClick={() => openVideo(item.videoUrl)}
            >
              <img src={item.thumbnail} alt={`${category?.title} thumbnail ${item.id}`} />
              <div className="video-overlay" />
              <div className="play-btn">▶</div>
            </div>
          ))}
        </div>
      ) : (
        <div className="category-empty">
          <p>No videos found for this category.</p>
        </div>
      )}
    </div>
  );
};

export default CategoryPage;