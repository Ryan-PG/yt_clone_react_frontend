import React from "react";
import { Link } from "react-router-dom";

const VideoCard = ({ video }) => {
  console.log("VideoCard video object:", video); // Debug: See video object
  console.log("Video ID:", video.id); // Debug: Check if ID exists

  if (!video || !video.id) {
    console.error("Video or video.id is missing:", video);
    return null;
  }

  return (
    <Link to={`/watch/${video.id}`} style={{ textDecoration: "none" }}>
      <div style={styles.card}>
        {video.thumbnail_url ? (
          <img
            src={`http://localhost:8000${video.thumbnail_url}`}
            alt={video.title}
            style={styles.thumbnail}
            onError={(e) => {
              console.error("Thumbnail failed to load:", video.thumbnail_url);
              e.target.style.display = "none";
            }}
          />
        ) : (
          <div style={styles.placeholderThumbnail}>No Thumbnail</div>
        )}

        <div style={styles.info}>
          <h3 style={styles.title}>{video.title || "Untitled"}</h3>
          <p style={styles.description}>
            {video.description
              ? video.description.substring(0, 100)
              : "No description"}
            ...
          </p>
          <div style={styles.meta}>
            <span>{video.uploader?.username || "Unknown"}</span>
            <span>• {video.views_count || 0} views</span>
            <span>
              •{" "}
              {video.created_at
                ? new Date(video.created_at).toLocaleDateString()
                : "Unknown date"}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

const styles = {
  card: {
    backgroundColor: "#fff",
    borderRadius: "8px",
    overflow: "hidden",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    transition: "transform 0.3s, box-shadow 0.3s",
    cursor: "pointer",
  },
  thumbnail: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
  },
  placeholderThumbnail: {
    width: "100%",
    height: "200px",
    backgroundColor: "#333",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  info: {
    padding: "1rem",
  },
  title: {
    fontSize: "1.1rem",
    marginBottom: "0.5rem",
    color: "#333",
  },
  description: {
    fontSize: "0.9rem",
    color: "#666",
    marginBottom: "0.5rem",
  },
  meta: {
    fontSize: "0.8rem",
    color: "#999",
    display: "flex",
    gap: "0.5rem",
  },
};

export default VideoCard;
