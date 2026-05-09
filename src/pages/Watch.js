import React, { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import VideoPlayer from "../components/VideoPlayer";
import { getVideo, getComments, addComment } from "../services/api";
import { useAuth } from "../contexts/AuthContext";

const Watch = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [video, setVideo] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [loading, setLoading] = useState(true);
  const hasFetched = useRef(false); // Add this ref to prevent double fetching

  useEffect(() => {
    if (id && !hasFetched.current) {
      hasFetched.current = true;
      fetchVideo();
      fetchComments();
    }
  }, [id]);

  const fetchVideo = async () => {
    try {
      const response = await getVideo(id);
      setVideo(response.data);
    } catch (error) {
      console.error("Error fetching video:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchComments = async () => {
    try {
      const response = await getComments(id);
      const commentsData = response.data.results || response.data || [];
      setComments(commentsData);
    } catch (error) {
      console.error("Error fetching comments:", error);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      const response = await addComment(id, newComment);
      setComments([response.data, ...comments]);
      setNewComment("");
    } catch (error) {
      console.error("Error adding comment:", error);
    }
  };

  if (loading) {
    return <div style={styles.loading}>Loading...</div>;
  }

  if (!video) {
    return <div style={styles.error}>Video not found</div>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.videoSection}>
        <VideoPlayer videoUrl={video.video_url} title={video.title} />

        <div style={styles.info}>
          <h1 style={styles.title}>{video.title}</h1>
          <div style={styles.meta}>
            <span>{video.uploader?.username}</span>
            <span>• {video.views_count} views</span>
            <span>• {new Date(video.created_at).toLocaleDateString()}</span>
          </div>
          <p style={styles.description}>{video.description}</p>
        </div>
      </div>

      <div style={styles.commentsSection}>
        <h3>Comments ({comments.length})</h3>

        {user && (
          <form onSubmit={handleAddComment} style={styles.commentForm}>
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Add a comment..."
              style={styles.commentInput}
              rows="3"
            />
            <button type="submit" style={styles.submitButton}>
              Post Comment
            </button>
          </form>
        )}

        <div style={styles.commentsList}>
          {comments.map((comment) => (
            <div key={comment.id} style={styles.comment}>
              <strong>{comment.user?.username}</strong>
              <p>{comment.text}</p>
              <small>{new Date(comment.created_at).toLocaleDateString()}</small>
            </div>
          ))}
        </div>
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
  videoSection: {
    marginBottom: "2rem",
  },
  info: {
    padding: "1rem 0",
  },
  title: {
    fontSize: "1.5rem",
    marginBottom: "0.5rem",
  },
  meta: {
    color: "#666",
    fontSize: "0.9rem",
    marginBottom: "1rem",
    display: "flex",
    gap: "1rem",
  },
  description: {
    lineHeight: "1.6",
    color: "#333",
  },
  commentsSection: {
    marginTop: "2rem",
  },
  commentForm: {
    marginBottom: "2rem",
  },
  commentInput: {
    width: "100%",
    padding: "0.5rem",
    marginBottom: "0.5rem",
    border: "1px solid #ddd",
    borderRadius: "4px",
    fontFamily: "inherit",
  },
  submitButton: {
    backgroundColor: "#ff0000",
    color: "white",
    border: "none",
    padding: "0.5rem 1rem",
    borderRadius: "4px",
    cursor: "pointer",
  },
  commentsList: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  comment: {
    padding: "1rem",
    borderBottom: "1px solid #eee",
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
};

export default Watch;
