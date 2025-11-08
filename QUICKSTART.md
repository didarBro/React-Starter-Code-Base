# Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### Step 1: Install Dependencies

#### Backend
```bash
cd backend
npm install
```

#### Frontend
```bash
cd frontend
npm install
```

### Step 2: Set Up Environment Variables

#### Backend (.env file in backend folder)
Create a `.env` file in the `backend` folder:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/mern-starter
JWT_SECRET=your_super_secret_jwt_key_change_this
CORS_ORIGIN=http://localhost:3000
```

#### Frontend (.env file in frontend folder)
Create a `.env` file in the `frontend` folder:
```env
VITE_API_URL=http://localhost:5000/api
```

### Step 3: Start MongoDB

Make sure MongoDB is running on your system:
- **Local MongoDB**: Start your local MongoDB service
- **MongoDB Atlas**: Use your Atlas connection string in `MONGODB_URI`

### Step 4: Start the Servers

#### Terminal 1 - Backend
```bash
cd backend
npm run dev
```
Backend will run on `http://localhost:5000`

#### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```
Frontend will run on `http://localhost:3000`

### Step 5: Test the Application

1. Open `http://localhost:3000` in your browser
2. You should see the MERN Starter homepage
3. Test the API by registering a new user at `/api/auth/register`

## 📝 Example API Calls

### Register a User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get Profile (Protected Route)
```bash
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## 🎯 Next Steps

1. Customize the User model for your needs
2. Add more models and routes
3. Implement additional features
4. Add authentication pages (Login/Register)
5. Customize the UI with your branding

## 🐛 Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running
- Check your `MONGODB_URI` in the `.env` file
- For MongoDB Atlas, ensure your IP is whitelisted

### Port Already in Use
- Change the `PORT` in backend `.env` file
- Update `VITE_API_URL` in frontend `.env` file accordingly

### CORS Errors
- Make sure `CORS_ORIGIN` in backend `.env` matches your frontend URL
- Check that both servers are running

Happy Coding! 🚀

