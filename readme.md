# Streamly — Video Sharing Platform Backend

A scalable, RESTful backend for a video-sharing platform inspired by modern streaming applications. Streamly provides APIs for user authentication, video management, comments, likes, subscriptions, playlists, and channel analytics.

Built with **Node.js, Express.js, MongoDB, and Mongoose**, the project follows a modular architecture designed for maintainability, extensibility, and production-oriented development.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Running the Project](#running-the-project)
- [API Reference](#api-reference)
- [Database Design](#database-design)
- [Authentication & Security](#authentication--security)
- [Error Handling](#error-handling)
- [Development Guidelines](#development-guidelines)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

Streamly is a backend application that powers the core functionality of a video-sharing platform.

It provides a structured REST API through which clients can:

- Register and authenticate users.
- Upload and manage videos.
- Interact with videos through likes and comments.
- Subscribe to channels.
- Create and manage playlists.
- Access channel statistics and dashboards.

The application uses MongoDB for persistent data storage and Mongoose for schema definition, validation, and database operations.

## Features

### 1. Authentication & User Management

- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Access token and refresh token workflow.
- Protected routes using authentication middleware.
- User profile management.
- Password and account management.

### 2. Video Management

- Upload and manage video content.
- Store video metadata and thumbnails.
- Retrieve video details.
- Update video information.
- Delete uploaded videos.
- Track video views.
- Publish and unpublish videos.
- Fetch videos uploaded by a channel.

### 3. Comments System

- Add comments to videos.
- Retrieve video comments.
- Update existing comments.
- Delete comments.
- Associate comments with authenticated users.

### 4. Likes System

- Like and unlike videos.
- Like and unlike comments.
- Like and unlike tweets.
- Retrieve videos liked by a user.
- Prevent duplicate likes through appropriate database constraints.

### 5. Subscription System

- Subscribe and unsubscribe from channels.
- Retrieve channel subscribers.
- Track user subscriptions.
- Prevent duplicate subscriptions.

### 6. Playlist Management

- Create playlists.
- Update playlist details.
- Add videos to playlists.
- Remove videos from playlists.
- Retrieve user playlists.
- Fetch individual playlists.
- Delete playlists.

### 7. Channel Dashboard

- Total uploaded videos.
- Total video views.
- Total subscribers.
- Total video likes.
- Retrieve channel-owned videos.
- Paginated video listings.

### 8. Health Monitoring

- Healthcheck endpoint.
- Standardized API response.
- Basic application availability monitoring.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | REST API framework |
| MongoDB | NoSQL database |
| Mongoose | ODM and schema management |
| JavaScript (ES Modules) | Application development |
| JWT | Authentication |
| bcrypt | Password hashing |
| Multer | File upload handling |
| Cloudinary | Media storage integration |
| Cookie-parser | Cookie handling |
| CORS | Cross-origin resource sharing |
| dotenv | Environment configuration |

---

## Architecture

Streamly follows a modular, layered backend architecture.

```text
                Client Application
                        |
                        v
                 Express Server
                        |
                        v
                  API Routes
                        |
                        v
                 Authentication
                   Middleware
                        |
                        v
                   Controllers
                        |
                        v
                    Models
                        |
                        v
                    MongoDB
```

### Architectural Components

**Routes**

Define API endpoints and connect incoming requests to their respective controllers.

**Middleware**

Handles authentication, request processing, file uploads, and error forwarding.

**Controllers**

Contain application business logic and coordinate database operations.

**Models**

Define MongoDB document structures, validation rules, and relationships using Mongoose.

**Utilities**

Provide reusable components such as API responses, API errors, and asynchronous error handling.

---

## Project Structure

```text
Streamly/
│
├── public/
│   └── temp/
│
├── src/
│   │
│   ├── controllers/
│   │   ├── user.controller.js
│   │   ├── video.controller.js
│   │   ├── comment.controller.js
│   │   ├── like.controller.js
│   │   ├── tweet.controller.js
│   │   ├── subscription.controller.js
│   │   ├── playlist.controller.js
│   │   ├── dashboard.controller.js
│   │   └── healthcheck.controller.js
│   │
│   ├── db/
│   │   └── index.js
│   │
│   ├── middlewares/
│   │   ├── auth.middleware.js
│   │   └── multer.middleware.js
│   │
│   ├── models/
│   │   ├── user.model.js
│   │   ├── video.model.js
│   │   ├── comment.model.js
│   │   ├── like.model.js
│   │   ├── tweet.model.js
│   │   ├── subscription.model.js
│   │   └── playlist.model.js
│   │
│   ├── routes/
│   │   ├── user.routes.js
│   │   ├── video.routes.js
│   │   ├── comment.routes.js
│   │   ├── like.routes.js
│   │   ├── tweet.routes.js
│   │   ├── subscription.routes.js
│   │   ├── playlist.routes.js
│   │   ├── dashboard.routes.js
│   │   └── healthcheck.routes.js
│   │
│   ├── utils/
│   │   ├── ApiError.js
│   │   ├── ApiResponse.js
│   │   └── asyncHandler.js
│   │
│   ├── app.js
│   └── index.js
│
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

*Note: Update this structure to match the actual files in the repository.*

---

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js (LTS recommended)
- npm
- MongoDB (local installation or MongoDB Atlas)
- Git

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

### 2. Navigate to the Project

```bash
cd Streamly
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

```bash
cp .env.example .env
```

On Windows PowerShell, you can also create the file manually.

Add the required environment variables.

---

## Environment Variables

Example `.env.example`:

```env
PORT=8000

MONGODB_URI=mongodb://127.0.0.1:27017

CORS_ORIGIN=http://localhost:5173

ACCESS_TOKEN_SECRET=your_access_token_secret
ACCESS_TOKEN_EXPIRY=1d

REFRESH_TOKEN_SECRET=your_refresh_token_secret
REFRESH_TOKEN_EXPIRY=10d

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

**Important:** Use strong, unique secrets in production. Never commit your actual `.env` file or expose credentials in source code.

The variable names and expiry formats must match the application's actual configuration.

---

## Running the Project

### Development Mode

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

Ensure the corresponding scripts exist in `package.json`.

Once the server starts, the API will be available at:

```text
http://localhost:8000
```

---

## API Reference

Base URL:

```text
/api/v1
```

### Authentication & Users

| Method | Endpoint | Description |
|---|---|---|
| POST | `/users/register` | Register a user |
| POST | `/users/login` | Login |
| POST | `/users/logout` | Logout |
| POST | `/users/refresh-token` | Refresh access token |
| GET | `/users/current-user` | Get authenticated user |
| PATCH | `/users/update-account` | Update account details |
| PATCH | `/users/change-password` | Change password |

### Videos

| Method | Endpoint | Description |
|---|---|---|
| GET | `/videos` | Get videos |
| POST | `/videos` | Upload a video |
| GET | `/videos/:videoId` | Get video details |
| PATCH | `/videos/:videoId` | Update video |
| DELETE | `/videos/:videoId` | Delete video |

### Comments

| Method | Endpoint | Description |
|---|---|---|
| GET | `/comments/:videoId` | Get video comments |
| POST | `/comments/:videoId` | Add a comment |
| PATCH | `/comments/c/:commentId` | Update a comment |
| DELETE | `/comments/c/:commentId` | Delete a comment |

### Likes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/likes/toggle/video/:videoId` | Toggle video like |
| POST | `/likes/toggle/comment/:commentId` | Toggle comment like |
| POST | `/likes/toggle/tweet/:tweetId` | Toggle tweet like |
| GET | `/likes/videos` | Get liked videos |

### Subscriptions

| Method | Endpoint | Description |
|---|---|---|
| POST | `/subscriptions/c/:channelId` | Toggle subscription |
| GET | `/subscriptions/c/:channelId` | Get channel subscribers |
| GET | `/subscriptions/u/:subscriberId` | Get subscribed channels |

### Playlists

| Method | Endpoint | Description |
|---|---|---|
| POST | `/playlists` | Create playlist |
| GET | `/playlists/user/:userId` | Get user playlists |
| GET | `/playlists/:playlistId` | Get playlist details |
| PATCH | `/playlists/:playlistId/add/:videoId` | Add video |
| PATCH | `/playlists/:playlistId/remove/:videoId` | Remove video |
| PATCH | `/playlists/:playlistId` | Update playlist |
| DELETE | `/playlists/:playlistId` | Delete playlist |

### Dashboard

| Method | Endpoint | Description |
|---|---|---|
| GET | `/dashboard/stats` | Get channel statistics |
| GET | `/dashboard/videos` | Get channel videos |

### Healthcheck

| Method | Endpoint | Description |
|---|---|---|
| GET | `/healthcheck` | Check API availability |

*API paths are based on the current route conventions and should be verified against the registered Express routers before release.*

---

## Database Design

Streamly uses MongoDB with Mongoose models.

Core collections:

| Collection | Responsibility |
|---|---|
| Users | User accounts and profile information |
| Videos | Video metadata and ownership |
| Comments | Video comments |
| Likes | Video, comment, and tweet likes |
| Tweets | Short text-based posts |
| Subscriptions | Subscriber-channel relationships |
| Playlists | User-created video collections |

### Relationships

```text
User
 ├── Videos
 ├── Comments
 ├── Tweets
 ├── Likes
 ├── Subscriptions
 └── Playlists

Video
 ├── Owner → User
 ├── Comments
 ├── Likes
 └── Playlists

Playlist
 ├── Owner → User
 └── Videos → Video[]

Subscription
 ├── Subscriber → User
 └── Channel → User
```

MongoDB ObjectId references are used to represent relationships between documents.

---

## Authentication & Security

The backend uses JWT-based authentication to protect user-specific operations.

Security considerations include:

- Password hashing using bcrypt.
- Access-token verification through authentication middleware.
- Refresh-token handling.
- Protected routes for authenticated operations.
- Ownership checks before modifying user resources.
- Environment-based secret management.
- Input validation for request parameters and body data.
- CORS configuration.
- Consistent error handling.

For production deployment, additional protections should include rate limiting, request-size limits, secure cookie configuration, centralized logging, and monitoring.

---

## Error Handling

Streamly uses reusable utility classes to maintain a consistent API response structure.

### ApiError

Provides a standardized structure for application errors.

### ApiResponse

Maintains a consistent response format for successful requests.

### asyncHandler

Wraps asynchronous Express controllers and forwards errors to centralized error-handling middleware.

---

## Development Guidelines

- Follow the existing modular project structure.
- Keep controllers focused on business logic.
- Use reusable middleware and utility functions.
- Validate incoming request data.
- Never trust client-provided ownership information.
- Keep sensitive credentials in environment variables.
- Use meaningful commit messages.
- Test API endpoints before merging changes.

---

## Roadmap

Planned improvements:

- [ ] Complete API integration testing.
- [ ] Add request validation using a schema validation library.
- [ ] Add rate limiting and security headers.
- [ ] Improve database indexing and query optimization.
- [ ] Add structured logging and monitoring.
- [ ] Implement comprehensive automated tests.
- [ ] Add API documentation using Swagger / OpenAPI.
- [ ] Add CI/CD workflows.
- [ ] Optimize video upload and streaming workflows.
- [ ] Add deployment and infrastructure configuration.

---

## Contributing

Contributions, suggestions, and bug reports are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Test the implementation.
5. Submit a pull request with a clear description.

---

## License

This project is currently maintained as a learning and development project.

I am currently trying to make it production like backend of video sharing platform

---

## Author

""Streamly Backend Development by Vishal Yadav""

Built with Node.js, Express.js, MongoDB, and Mongoose.

GitHub: [Vishal Yadav](https://github.com/vishal41643-stack/Streamly)

---

<p align="center">
  "Streamly — Building the foundation of a modern video-sharing platform."
</p>
