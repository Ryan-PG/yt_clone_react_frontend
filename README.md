# VideoClone Frontend

A modern, responsive React frontend for a YouTube-like video platform. Features video upload, streaming, user authentication, comments, and more.

## 🎥 Features

- **User Authentication**: Register, login, logout with token-based auth
- **Video Feed**: Browse videos sorted by latest uploads
- **Video Upload**: Upload videos with titles, descriptions, and thumbnails
- **Video Player**: Custom video player with play/pause, volume, and fullscreen
- **Comment System**: Add and view comments on videos
- **User Profiles**: View user channels and their uploaded videos
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Infinite Scroll**: Load more videos as you scroll (optional)
- **Search & Filter**: Find videos by title or uploader (optional)

## Backend Codes
https://github.com/Ryan-PG/yt_clone_django_backend

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher) or yarn
- Backend API running (see backend README)

## 🛠️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/videoclone-frontend.git
cd videoclone-frontend
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Environment Configuration

Create a `.env` file in the root directory:

```env
# API Configuration
REACT_APP_API_URL=http://localhost:8000/api
REACT_APP_MEDIA_URL=http://localhost:8000

# App Configuration
REACT_APP_APP_NAME=VideoClone
REACT_APP_VERSION=1.0.0

# Optional Features
REACT_APP_ENABLE_ANALYTICS=false
REACT_APP_ENABLE_NOTIFICATIONS=true

# Pagination
REACT_APP_VIDEOS_PER_PAGE=12

# File Upload Limits
REACT_APP_MAX_VIDEO_SIZE=524288000  # 500MB in bytes
REACT_APP_MAX_THUMBNAIL_SIZE=5242880  # 5MB in bytes
```

### 4. Start Development Server

```bash
npm start
# or
yarn start
```

The app will open at `http://localhost:3000`

## 📁 Project Structure

```
videoclone-frontend/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/          # Reusable components
│   │   ├── Navbar.js        # Navigation bar
│   │   ├── VideoCard.js     # Video preview card
│   │   ├── VideoPlayer.js   # Video player component
│   │   └── PrivateRoute.js  # Protected route wrapper
│   ├── pages/               # Page components
│   │   ├── Home.js          # Video feed page
│   │   ├── Login.js         # Login page
│   │   ├── Register.js      # Registration page
│   │   ├── Upload.js        # Video upload page
│   │   ├── Watch.js         # Video watch page
│   │   └── Profile.js       # User profile page
│   ├── contexts/            # React contexts
│   │   └── AuthContext.js   # Authentication context
│   ├── services/            # API services
│   │   └── api.js           # API client & endpoints
│   ├── styles/              # Global styles
│   │   └── global.css
│   ├── utils/               # Utility functions
│   │   ├── formatDate.js
│   │   ├── formatViews.js
│   │   └── validators.js
│   ├── App.js               # Main app component
│   ├── App.css              # App styles
│   └── index.js             # Entry point
├── .env                     # Environment variables
├── .gitignore
├── package.json
└── README.md
```

## 🚀 Available Scripts

| Command          | Description                  |
| ---------------- | ---------------------------- |
| `npm start`      | Runs app in development mode |
| `npm test`       | Launches test runner         |
| `npm run build`  | Builds app for production    |
| `npm run eject`  | Ejects from Create React App |
| `npm run lint`   | Runs ESLint                  |
| `npm run format` | Formats code with Prettier   |

## 🔌 API Integration

### API Service Configuration

The frontend communicates with the backend through a centralized API service (`src/services/api.js`):

```javascript
import api from "./services/api";

// Authentication
await api.post("/auth/login/", credentials);
await api.post("/auth/register/", userData);
await api.post("/auth/logout/");

// Videos
await api.get("/videos/");
await api.get(`/videos/${id}/`);
await api.post("/videos/upload/", formData);
await api.get(`/videos/user/${userId}/`);

// Comments
await api.get(`/videos/${videoId}/comments/`);
await api.post(`/videos/${videoId}/comments/`, { text });
```

### Authentication Flow

1. User registers/login → Server returns token
2. Token stored in `localStorage`
3. Token automatically added to all requests
4. On logout, token is removed

## 🎨 Component Documentation

### VideoCard Component

Displays a video preview in the feed:

```jsx
<VideoCard video={videoObject} />
```

**Props:**

- `video` (object, required): Video object with id, title, thumbnail, etc.

### VideoPlayer Component

Custom video player for watching videos:

```jsx
<VideoPlayer videoUrl={videoUrl} title={title} />
```

**Props:**

- `videoUrl` (string, required): URL to video file
- `title` (string, optional): Video title for accessibility

### PrivateRoute Component

Protects routes that require authentication:

```jsx
<PrivateRoute>
  <Upload />
</PrivateRoute>
```

## 📱 Pages Documentation

### Home Page (`/`)

- Displays video feed ordered by latest
- Infinite scroll pagination
- Search bar (optional)
- Category filters (optional)

### Watch Page (`/watch/:id`)

- Video player
- Video details (title, description, uploader)
- Comment section
- View counter
- Related videos (optional)

### Upload Page (`/upload`)

- Video file upload (MP4, MOV, MPEG)
- Thumbnail upload (JPG, PNG)
- Title and description fields
- Progress indicator
- File size validation

### Profile Page (`/profile/:id`)

- User information display
- Uploaded videos grid
- Subscriber count
- Channel customization (optional)

### Login Page (`/login`)

- Username/password form
- Error handling
- Redirect to home after login

### Register Page (`/register`)

- Username, email, password fields
- Password confirmation
- Validation messages

## 🔧 Environment Variables

| Variable                       | Description            | Default                     |
| ------------------------------ | ---------------------- | --------------------------- |
| `REACT_APP_API_URL`            | Backend API URL        | `http://localhost:8000/api` |
| `REACT_APP_MEDIA_URL`          | Media files URL        | `http://localhost:8000`     |
| `REACT_APP_APP_NAME`           | Application name       | `VideoClone`                |
| `REACT_APP_VIDEOS_PER_PAGE`    | Videos per page        | `12`                        |
| `REACT_APP_MAX_VIDEO_SIZE`     | Max video size (bytes) | `524288000`                 |
| `REACT_APP_MAX_THUMBNAIL_SIZE` | Max thumbnail size     | `5242880`                   |

## 🎯 Key Features Implementation

### Video Upload with Progress

```javascript
const uploadVideo = async (formData) => {
  const config = {
    onUploadProgress: (progressEvent) => {
      const percent = Math.round(
        (progressEvent.loaded * 100) / progressEvent.total
      );
      setUploadProgress(percent);
    },
  };

  const response = await api.post("/videos/upload/", formData, config);
  return response.data;
};
```

### Infinite Scroll

```javascript
useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting && hasMore && !loading) {
        loadMoreVideos();
      }
    },
    { threshold: 0.5 }
  );

  if (observerRef.current) {
    observer.observe(observerRef.current);
  }

  return () => observer.disconnect();
}, [hasMore, loading]);
```

### Error Handling

```javascript
try {
  await api.post("/videos/upload/", formData);
  navigate("/");
} catch (error) {
  if (error.response) {
    // Server responded with error
    setError(error.response.data.message);
  } else if (error.request) {
    // Request made but no response
    setError("Cannot connect to server");
  } else {
    // Something else happened
    setError(error.message);
  }
}
```

## 🚢 Deployment

### Build for Production

```bash
npm run build
```

This creates a `build/` folder with optimized production files.

### Deploy to Netlify

1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `build`
4. Add environment variables in Netlify dashboard
5. Deploy!

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to AWS S3

1. Build the project: `npm run build`
2. Upload `build/` folder to S3 bucket
3. Enable static website hosting
4. Configure CloudFront for CDN

### Nginx Configuration for Static Hosting

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    root /var/www/videoclone-frontend/build;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /static {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

## 🧪 Testing

### Run Tests

```bash
npm test
```

### Example Component Test

```javascript
import { render, screen } from "@testing-library/react";
import VideoCard from "./VideoCard";

const mockVideo = {
  id: 1,
  title: "Test Video",
  views_count: 1000,
  uploader: { username: "testuser" },
};

test("renders video card with title", () => {
  render(<VideoCard video={mockVideo} />);
  expect(screen.getByText("Test Video")).toBeInTheDocument();
});
```

## 📦 Dependencies

### Core Dependencies

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.20.0",
  "axios": "^1.6.0"
}
```

### Development Dependencies

```json
{
  "@testing-library/react": "^13.4.0",
  "eslint": "^8.55.0",
  "prettier": "^3.1.0"
}
```

### Complete package.json

```json
{
  "name": "videoclone-frontend",
  "version": "1.0.0",
  "private": true,
  "dependencies": {
    "@testing-library/jest-dom": "^5.17.0",
    "@testing-library/react": "^13.4.0",
    "@testing-library/user-event": "^13.5.0",
    "axios": "^1.6.2",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.1",
    "react-scripts": "5.0.1",
    "web-vitals": "^2.1.4"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject",
    "lint": "eslint src/**/*.js",
    "format": "prettier --write src/**/*.js"
  },
  "eslintConfig": {
    "extends": ["react-app"]
  },
  "browserslist": {
    "production": [">0.2%", "not dead", "not op_mini all"],
    "development": [
      "last 1 chrome version",
      "last 1 firefox version",
      "last 1 safari version"
    ]
  },
  "devDependencies": {
    "eslint": "^8.55.0",
    "prettier": "^3.1.0"
  }
}
```

## 🎨 Styling

The app uses CSS-in-JS with inline styles for simplicity. For production, consider:

- **CSS Modules**: For component-scoped styles
- **Tailwind CSS**: For utility-first styling
- **Styled Components**: For dynamic styling
- **Material-UI**: For pre-built components

### Global Styles (index.css)

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto",
    "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans",
    "Helvetica Neue", sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background-color: #f5f5f5;
}

code {
  font-family: source-code-pro, Menlo, Monaco, Consolas, "Courier New",
    monospace;
}
```

## 🔒 Security Best Practices

1. **Never commit `.env` file** - Add to `.gitignore`
2. **Use HTTPS in production** - Configure SSL certificates
3. **Validate all user inputs** - Both client and server side
4. **Implement rate limiting** - Prevent abuse of upload endpoint
5. **Sanitize user content** - Prevent XSS attacks
6. **Use Content Security Policy** - Add CSP headers

## 📊 Performance Optimization

### Code Splitting

```javascript
const Upload = React.lazy(() => import("./pages/Upload"));
const Watch = React.lazy(() => import("./pages/Watch"));

// In App.js
<Suspense fallback={<div>Loading...</div>}>
  <Routes>
    <Route path="/upload" element={<Upload />} />
    <Route path="/watch/:id" element={<Watch />} />
  </Routes>
</Suspense>;
```

### Image Optimization

- Use WebP format for thumbnails
- Implement lazy loading for images
- Use responsive images with srcset

### Video Optimization

- Implement HLS streaming for better performance
- Lazy load video player component
- Preload video metadata only

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## 🙏 Acknowledgments

- React team for amazing framework
- Django REST Framework for backend API
- All contributors and testers

## 📞 Support

- Create an issue on GitHub
- Email: support@yourdomain.com
- Documentation: https://docs.yourdomain.com

## ⚡ Quick Start Commands

```bash
# Clone and setup
git clone <frontend-repo-url>
cd videoclone-frontend
npm install
cp .env.example .env  # Edit with your backend URL

# Run development server
npm start

# Build for production
npm run build

# Run tests
npm test
```

## 🐛 Troubleshooting

### Common Issues

**CORS errors:**

- Ensure backend CORS settings include `http://localhost:3000`
- Check `REACT_APP_API_URL` is correct

**API calls failing:**

- Verify backend server is running on port 8000
- Check network tab for error details

**Upload failing:**

- Check file size limits in `.env`
- Verify backend max upload size settings

**Blank page after build:**

- Check `homepage` in package.json
- Verify static file serving configuration

---

**Note**: Make sure the backend API is running before starting the frontend. Update the `REACT_APP_API_URL` in `.env` to point to your backend server.
