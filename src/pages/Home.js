import React, { useState, useEffect } from "react";
import VideoCard from "../components/VideoCard";
import { getVideos } from "../services/api";

const Home = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      const response = await getVideos();
      // Check if response.data has results (paginated) or is an array
      const videoData = response.data.results || response.data || [];
      setVideos(videoData);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching videos:", error);
      setError("Failed to load videos");
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={styles.loading}>Loading videos...</div>;
  }

  if (error) {
    return <div style={styles.error}>{error}</div>;
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Latest Videos</h1>
      <div style={styles.grid}>
        {videos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
      {videos.length === 0 && (
        <div style={styles.empty}>No videos yet. Be the first to upload!</div>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "2rem 20px",
  },
  title: {
    marginBottom: "2rem",
    color: "#333",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "2rem",
  },
  loading: {
    textAlign: "center",
    padding: "3rem",
    fontSize: "1.2rem",
  },
  error: {
    textAlign: "center",
    padding: "3rem",
    color: "red",
  },
  empty: {
    textAlign: "center",
    padding: "3rem",
    color: "#666",
  },
};

export default Home;
