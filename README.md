# MERN Stack Starter Template

A professional, production-ready MERN (MongoDB, Express, React, Node.js) stack starter template with modern tooling and best practices.

## 🚀 Features

### Frontend
- ⚡ **React 18** with Vite for fast development
- 🎨 **Tailwind CSS** for utility-first styling
- 🛣️ **React Router** for navigation
- 🔐 **Authentication** with JWT tokens
- 📦 **Axios** for API calls
- 🎯 **Professional folder structure**

### Backend
- 🚀 **Node.js** with Express.js
- 🍃 **MongoDB** with Mongoose ODM
- 🔒 **JWT Authentication** with secure password hashing
- 🛡️ **Security middleware** (Helmet, CORS, Rate Limiting)
- ✅ **Input validation** with express-validator
- 📝 **MVC architecture** with organized folder structure
- 🔍 **Error handling** middleware

## 📁 Project Structure

```
ReactStartarCode/
├── frontend/                 # React + Vite frontend
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   │   ├── common/       # Common UI components
│   │   │   └── layout/       # Layout components
│   │   ├── pages/            # Page components
│   │   ├── context/          # React Context providers
│   │   ├── hooks/            # Custom React hooks
│   │   ├── utils/            # Utility functions
│   │   ├── App.jsx           # Main App component
│   │   └── main.jsx          # Entry point
│   ├── public/               # Static assets
│   ├── package.json
│   └── vite.config.js
│
├── backend/                  # Node.js + Express backend
│   ├── config/               # Configuration files
│   ├── controllers/          # Route controllers
│   ├── middleware/           # Custom middleware
│   ├── models/               # Mongoose models
│   ├── routes/               # API routes
│   ├── utils/                # Utility functions
│   ├── server.js             # Server entry point
│   └── package.json
│
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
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

3. Create a `.env` file in the backend directory:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/mern-starter
JWT_SECRET=your_jwt_secret_key_here_change_this_in_production
CORS_ORIGIN=http://localhost:3000
```

4. Start the development server:
```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory:
```env
VITE_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get current user profile (Protected)
- `PUT /api/auth/profile` - Update user profile (Protected)

### Users (Admin Only)
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your_token>
```

## 🎨 Frontend Features

### Components
- **Layout**: Navbar, Footer, Layout wrapper
- **Common**: Button, Input (reusable UI components)
- **Pages**: Home, About (example pages)

### Utilities
- **API Client**: Configured Axios instance with interceptors
- **Auth Context**: React Context for authentication state
- **Custom Hooks**: `useAuth` hook for authentication

## 🗄️ Database

The application uses MongoDB with Mongoose. The User model includes:
- Name, Email, Password
- Role (user/admin)
- Timestamps (createdAt, updatedAt)
- Password hashing with bcrypt

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Helmet.js for security headers
- CORS configuration
- Rate limiting
- Input validation
- Error handling middleware

## 🚀 Deployment

### Backend
1. Set `NODE_ENV=production` in your `.env` file
2. Update `MONGODB_URI` to your production database
3. Set a strong `JWT_SECRET`
4. Deploy to platforms like Heroku, Railway, or AWS

### Frontend
1. Build the production bundle:
```bash
npm run build
```
2. Deploy the `dist` folder to platforms like Vercel, Netlify, or AWS S3

## 📝 Environment Variables

### Backend (.env)
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `CORS_ORIGIN` - Allowed CORS origin

### Frontend (.env)
- `VITE_API_URL` - Backend API URL

## 🤝 Contributing

This is a starter template. Feel free to customize it for your projects!

## 📄 License

ISC

## 🎯 Next Steps

1. Customize the User model for your needs
2. Add more models and routes
3. Implement additional features
4. Add testing (Jest, React Testing Library)
5. Set up CI/CD pipeline
6. Add Docker configuration
7. Implement file uploads
8. Add real-time features with Socket.io

---

Happy Coding! 🚀

