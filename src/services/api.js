import axios from "axios";

const API_BASE_URL = "http://localhost:8000/api";

// Function to get CSRF token from cookies
const getCSRFToken = () => {
  const name = "csrftoken";
  let cookieValue = null;
  if (document.cookie && document.cookie !== "") {
    const cookies = document.cookie.split(";");
    for (let i = 0; i < cookies.length; i++) {
      const cookie = cookies[i].trim();
      if (cookie.substring(0, name.length + 1) === name + "=") {
        cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
        break;
      }
    }
  }
  return cookieValue;
};

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // Important for sending cookies
});

// Add token and CSRF token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Token ${token}`;
    }

    // Add CSRF token for non-GET requests
    if (config.method !== "get") {
      const csrfToken = getCSRFToken();
      if (csrfToken) {
        config.headers["X-CSRFToken"] = csrfToken;
      }
    }

    // DON'T set Content-Type for FormData - browser will set it with boundary
    if (config.data instanceof FormData) {
      delete config.headers["Content-Type"];
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Auth APIs
export const register = (userData) => api.post("/auth/register/", userData);
export const login = (credentials) => api.post("/auth/login/", credentials);
export const logout = () => api.post("/auth/logout/");
export const getProfile = () => api.get("/auth/profile/");
export const updateProfile = (data) => api.patch("/auth/profile/", data);

// Video APIs
export const getVideos = () => api.get("/videos/");
export const getVideo = (id) => api.get(`/videos/${id}/`);
export const uploadVideo = (formData) => {
  // Log what we're sending for debugging
  console.log("Uploading video with data:", {
    title: formData.get("title"),
    description: formData.get("description"),
    video_file: formData.get("video_file")?.name,
    thumbnail: formData.get("thumbnail")?.name,
  });

  return api.post("/videos/upload/", formData);
};
export const getUserVideos = (userId) => api.get(`/videos/user/${userId}/`);
export const getComments = (videoId) => api.get(`/videos/${videoId}/comments/`);
export const addComment = (videoId, text) =>
  api.post(`/videos/${videoId}/comments/`, { text });

export default api;
