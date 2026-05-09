import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import VideoCard from "../components/VideoCard";
import { getUserVideos, getProfile } from "../services/api";
import { useAuth } from "../contexts/AuthContext";

const Profile = () => {
  const { id } = useParams();
  const { user: currentUser } = useAuth();
  const [profileUser, setProfileUser] = useState(null);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
    fetchUserVideos();
  }, [id]);

  const fetchProfile = async () => {
    if (currentUser && parseInt(id) === currentUser.id) {
      setProfileUser(currentUser);
    } else {
      // For other users, we'd need a public profile endpoint
      // For now, we'll just use the current user
      try {
        const response = await getProfile();
        setProfileUser(response.data);
      } catch (error) {
        console.error("Error fetching profile:", error);
      }
    }
  };

  const fetchUserVideos = async () => {
    try {
      const response = await getUserVideos(id);
      setVideos(response.data);
    } catch (error) {
      console.error("Error fetching user videos:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={styles.loading}>Loading profile...</div>;
  }

  if (!profileUser) {
    return <div style={styles.error}>User not found</div>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.profileInfo}>
          {profileUser.profile_picture && (
            <img
              src={`http://localhost:8000${profileUser.profile_picture}`}
              alt={profileUser.username}
              style={styles.avatar}
            />
          )}
          <div>
            <h1 style={styles.username}>{profileUser.username}</h1>
            <p style={styles.stats}>
              {profileUser.subscribers_count} subscribers • {videos.length}{" "}
              videos
            </p>
            {profileUser.bio && <p style={styles.bio}>{profileUser.bio}</p>}
          </div>
        </div>
      </div>

      <div style={styles.videosSection}>
        <h2 style={styles.sectionTitle}>Videos</h2>
        <div style={styles.grid}>
          {videos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
        {videos.length === 0 && (
          <div style={styles.empty}>No videos uploaded yet</div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "2rem 20px",
  },
  header: {
    marginBottom: "2rem",
    paddingBottom: "2rem",
    borderBottom: "1px solid #eee",
  },
  profileInfo: {
    display: "flex",
    gap: "2rem",
    alignItems: "center",
  },
  avatar: {
    width: "100px",
    height: "100px",
    borderRadius: "50%",
    objectFit: "cover",
  },
  username: {
    fontSize: "2rem",
    marginBottom: "0.5rem",
  },
  stats: {
    color: "#666",
    marginBottom: "0.5rem",
  },
  bio: {
    color: "#333",
    marginTop: "0.5rem",
  },
  videosSection: {
    marginTop: "2rem",
  },
  sectionTitle: {
    marginBottom: "1.5rem",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "2rem",
  },
  loading: {
    textAlign: "center",
    padding: "3rem",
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

export default Profile;
