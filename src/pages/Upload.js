import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { uploadVideo } from "../services/api";
import api from "../services/api";

const Upload = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    video_file: null,
    thumbnail: null,
  });
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  // Fetch CSRF token when component mounts
  useEffect(() => {
    const fetchCSRFToken = async () => {
      try {
        await api.get("/auth/csrf/");
      } catch (error) {
        console.error("Error fetching CSRF token:", error);
      }
    };
    fetchCSRFToken();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    console.log(`${e.target.name} selected:`, file?.name);
    setFormData({
      ...formData,
      [e.target.name]: file,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.video_file) {
      setError("Title and video file are required");
      return;
    }

    // Validate file size (e.g., max 500MB)
    if (formData.video_file.size > 500 * 1024 * 1024) {
      setError("Video file must be less than 500MB");
      return;
    }

    // Validate file type
    const validVideoTypes = ["video/mp4", "video/mpeg", "video/quicktime"];
    if (!validVideoTypes.includes(formData.video_file.type)) {
      setError("Please upload a valid video file (MP4, MPEG, or MOV)");
      return;
    }

    setUploading(true);
    setError("");

    const data = new FormData();
    data.append("title", formData.title);
    data.append("description", formData.description || "");
    data.append("video_file", formData.video_file);
    if (formData.thumbnail) {
      data.append("thumbnail", formData.thumbnail);
    }

    try {
      const response = await uploadVideo(data);
      console.log("Upload successful:", response);
      navigate("/");
    } catch (error) {
      console.error("Upload error details:", error);
      if (error.response) {
        console.error("Response status:", error.response.status);
        console.error("Response data:", error.response.data);
        setError(
          `Upload failed: ${
            error.response.data.detail ||
            error.response.statusText ||
            "Please try again"
          }`
        );
      } else if (error.request) {
        setError(
          "No response from server. Please check if Django server is running."
        );
      } else {
        setError(`Upload failed: ${error.message}`);
      }
    } finally {
      setUploading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.formContainer}>
        <h1 style={styles.title}>Upload Video</h1>

        {error && <div style={styles.error}>{error}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Title *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              style={styles.input}
              placeholder="Enter video title"
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="5"
              style={styles.textarea}
              placeholder="Describe your video..."
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Video File * (Max 500MB)</label>
            <input
              type="file"
              name="video_file"
              onChange={handleFileChange}
              accept="video/*"
              required
              style={styles.fileInput}
            />
            <small style={styles.hint}>Supported formats: MP4, MOV, MPEG</small>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Thumbnail (optional)</label>
            <input
              type="file"
              name="thumbnail"
              onChange={handleFileChange}
              accept="image/jpeg,image/png,image/jpg"
              style={styles.fileInput}
            />
            <small style={styles.hint}>
              Recommended: 1280x720 pixels, JPG or PNG
            </small>
          </div>

          <button
            type="submit"
            disabled={uploading}
            style={uploading ? styles.buttonDisabled : styles.button}
          >
            {uploading ? "Uploading..." : "Upload Video"}
          </button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "800px",
    margin: "0 auto",
    padding: "2rem 20px",
  },
  formContainer: {
    backgroundColor: "#fff",
    padding: "2rem",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  title: {
    marginBottom: "2rem",
    color: "#333",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem",
  },
  formGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },
  label: {
    fontWeight: "bold",
    color: "#555",
  },
  input: {
    padding: "0.75rem",
    border: "1px solid #ddd",
    borderRadius: "4px",
    fontSize: "1rem",
  },
  textarea: {
    padding: "0.75rem",
    border: "1px solid #ddd",
    borderRadius: "4px",
    fontSize: "1rem",
    fontFamily: "inherit",
  },
  fileInput: {
    padding: "0.5rem",
    border: "1px solid #ddd",
    borderRadius: "4px",
  },
  hint: {
    color: "#666",
    fontSize: "0.85rem",
  },
  button: {
    backgroundColor: "#ff0000",
    color: "white",
    border: "none",
    padding: "1rem",
    borderRadius: "4px",
    fontSize: "1rem",
    cursor: "pointer",
    transition: "background 0.3s",
  },
  buttonDisabled: {
    backgroundColor: "#ccc",
    color: "white",
    border: "none",
    padding: "1rem",
    borderRadius: "4px",
    fontSize: "1rem",
    cursor: "not-allowed",
  },
  error: {
    backgroundColor: "#ffebee",
    color: "#c62828",
    padding: "0.75rem",
    borderRadius: "4px",
    marginBottom: "1rem",
  },
};

export default Upload;
