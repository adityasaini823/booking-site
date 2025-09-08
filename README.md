# Booking Site

A full-stack booking application with user authentication, profile management, and file upload capabilities.

## Features

- User authentication and authorization
- Profile management with picture uploads
- Trip booking system
- Admin panel for trip management
- Responsive design

## Tech Stack

### Backend

- Node.js with Express.js
- MongoDB with Mongoose
- JWT authentication
- Multer for file uploads
- bcryptjs for password hashing

### Frontend

- React.js
- Context API for state management
- Axios for API calls
- Custom toast notifications

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:

   ```bash
   cd backend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create environment file:

   ```bash
   cp .env.example .env
   ```

4. Update the `.env` file with your configuration:

   ```env
   PORT=5000
   NODE_ENV=development
   MONGO_URI=mongodb://localhost:27017/booking-site
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   JWT_EXPIRE=7d
   MAX_FILE_SIZE=5242880
   UPLOAD_PATH=uploads/profiles
   FRONTEND_URL=http://localhost:3000
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to the frontend directory:

   ```bash
   cd frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create environment file:

   ```bash
   cp .env.example .env
   ```

4. Update the `.env` file with your configuration:

   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   REACT_APP_BASE_URL=http://localhost:5000
   REACT_APP_NAME=Booking Site
   REACT_APP_VERSION=1.0.0
   REACT_APP_MAX_FILE_SIZE=5242880
   REACT_APP_ALLOWED_FILE_TYPES=image/jpeg,image/jpg,image/png,image/gif,image/webp
   ```

5. Start the development server:
   ```bash
   npm start
   ```

## Environment Variables

### Backend Environment Variables

| Variable        | Description                       | Default                                  |
| --------------- | --------------------------------- | ---------------------------------------- |
| `PORT`          | Server port                       | `5000`                                   |
| `NODE_ENV`      | Environment mode                  | `development`                            |
| `MONGO_URI`     | MongoDB connection string         | `mongodb://localhost:27017/booking-site` |
| `JWT_SECRET`    | JWT signing secret                | Required                                 |
| `JWT_EXPIRE`    | JWT expiration time               | `7d`                                     |
| `MAX_FILE_SIZE` | Maximum file upload size in bytes | `5242880` (5MB)                          |
| `UPLOAD_PATH`   | Upload directory path             | `uploads/profiles`                       |
| `FRONTEND_URL`  | Frontend URL for CORS             | `http://localhost:3000`                  |

### Frontend Environment Variables

| Variable                       | Description                   | Default                                               |
| ------------------------------ | ----------------------------- | ----------------------------------------------------- |
| `REACT_APP_API_URL`            | Backend API URL               | `http://localhost:5000/api`                           |
| `REACT_APP_BASE_URL`           | Backend base URL              | `http://localhost:5000`                               |
| `REACT_APP_NAME`               | Application name              | `Booking Site`                                        |
| `REACT_APP_VERSION`            | Application version           | `1.0.0`                                               |
| `REACT_APP_MAX_FILE_SIZE`      | Maximum file upload size      | `5242880` (5MB)                                       |
| `REACT_APP_ALLOWED_FILE_TYPES` | Allowed file types for upload | `image/jpeg,image/jpg,image/png,image/gif,image/webp` |

## File Upload Features

- **Profile Picture Upload**: Users can upload and update their profile pictures
- **File Validation**: Automatic validation for file type and size
- **Image Optimization**: Supports JPEG, PNG, GIF, and WebP formats
- **Secure Storage**: Files are stored securely on the server with unique filenames
- **Automatic Cleanup**: Old profile pictures are automatically removed when new ones are uploaded

## API Endpoints

### Authentication

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### User Profile

- `GET /api/trips/profile/me` - Get user profile
- `PUT /api/trips/profile/me` - Update user profile
- `POST /api/trips/profile/upload-avatar` - Upload profile picture

### Trips

- `GET /api/trips` - Get all trips
- `GET /api/trips/:id` - Get trip by ID

### Bookings

- `GET /api/bookings` - Get user bookings
- `POST /api/bookings` - Create new booking

## Development

### Running in Development Mode

1. Start the backend server:

   ```bash
   cd backend && npm run dev
   ```

2. Start the frontend server:

   ```bash
   cd frontend && npm start
   ```

3. Access the application at `http://localhost:3000`

### File Structure

```
├── backend/
│   ├── config/
│   │   ├── db.js
│   │   └── multer.js
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── uploads/
│   ├── .env.example
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── App.jsx
│   ├── .env.example
│   └── package.json
└── README.md
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
