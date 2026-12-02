#our project series
this is our first project to learn the backend
# Streamly – Video Streaming Platform Backend

A RESTful backend for a video streaming platform inspired by YouTube, built using **Node.js, Express.js, MongoDB, and Mongoose**. The project focuses on backend development, REST API design, authentication, database relationships, and efficient data handling.

## 🚀 Project Overview

Streamly is a backend application that provides APIs for managing users, videos, subscriptions, channel profiles, and watch history.

The application follows a modular architecture with separate routes, controllers, models, middlewares, and utility functions to keep the codebase organized and maintainable.

## ✨ Key Features

- **User Authentication:** User registration, login, logout, and JWT-based authentication.
- **User Management:** Manage user profiles and account information.
- **Video Management:** Backend APIs for handling video-related operations.
- **Channel Profiles:** Fetch channel information and subscriber statistics.
- **Subscription System:** Subscribe to and unsubscribe from channels.
- **Watch History:** Retrieve a user's previously watched videos.
- **Cloudinary Integration:** Cloud-based media handling.
- **File Uploads:** Multer middleware for processing uploaded files.
- **Aggregation Pipelines:** MongoDB aggregation for complex queries, relationships, and data processing.
- **Centralized Error Handling:** Reusable API error and asynchronous handler utilities.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | NoSQL database |
| Mongoose | ODM for MongoDB |
| JWT | Authentication |
| bcrypt | Password hashing |
| Multer | File upload handling |
| Cloudinary | Cloud media storage |
| Postman | API testing |

## 🏗️ Project Structure

```text
Streamly/
│
├── public/
│   └── temp/
│
├── src/
│   ├── controllers/
│   │   └── user.controller.js
│   │
│   ├── db/
│   │   └── index.js
│   │
│   ├── middlewares/
│   │   ├── auth.middlewares.js
│   │   └── multer.middlewares.js
│   │
│   ├── models/
│   │   ├── user.model.js
│   │   ├── video.model.js
│   │   └── subscription.model.js
│   │
│   ├── routes/
│   │   └── user.route.js
│   │
│   ├── utils/
│   │   ├── ApiResponse.js
│   │   ├── apiError.js
│   │   ├── asyncHandler.js
│   │   └── cloudnary.js
│   │
│   ├── app.js
│   ├── constants.js
│   └── index.js
│
├── .env
├── .gitignore
├── package.json
└── README.md
```

## 🔐 Authentication & Security

- JWT-based authentication for protected routes.
- Password hashing using bcrypt.
- Authentication middleware to verify user access.
- Secure handling of environment variables.
- Centralized error handling for consistent API responses.

## 🧪 API Testing with Postman

All implemented API endpoints were individually tested using **Postman** to verify their functionality and responses.

Testing included:

- Request and response validation.
- Authentication and protected route verification.
- Testing different request methods and payloads.
- Checking success and error responses.
- Verifying database operations and API behavior.

This helped validate the backend functionality and identify issues during development.

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/vishal41643-stack/streamly.git
```

### 2. Navigate to the project

```bash
cd streamly
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory and add the environment variables required by the application.

For example:

```env
PORT=8000
MONGODB_URI=your_mongodb_connection_string
CORS_ORIGIN=your_frontend_origin
ACCESS_TOKEN_SECRET=your_access_token_secret
REFRESH_TOKEN_SECRET=your_refresh_token_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Use the exact variable names expected by your application.

### 5. Start the development server

```bash
npm run dev
```

## 🎯 Key Learning Outcomes

Through this project, I gained practical experience in:

- Building RESTful APIs using Express.js.
- Designing MongoDB schemas and relationships using Mongoose.
- Implementing JWT authentication and authorization.
- Working with MongoDB aggregation pipelines and lookup operations.
- Handling file uploads and cloud media integration.
- Structuring a maintainable backend application.
- Testing APIs and debugging backend functionality using Postman.

## 👨‍💻 Developer

**Vishal Yadav**

Backend Developer | Node.js | Express.js | MongoDB

GitHub: [vishal41643-stack](https://github.com/vishal41643-stack)

---

*Streamly is a backend-focused project developed to demonstrate practical backend engineering concepts, API development, database management, authentication, and API testing.*
