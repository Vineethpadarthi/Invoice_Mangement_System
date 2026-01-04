# Quick Setup Guide

## Step-by-Step Setup

### 1. Install Backend Dependencies
```bash
cd backend
npm install
```

### 2. Configure Backend Environment
Create a `.env` file in the `backend` folder:
```
PORT=5000
JWT_SECRET=your-secret-key-change-in-production
```

### 3. Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

### 4. Configure Frontend Environment (Optional)
Create a `.env` file in the `frontend` folder:
```
REACT_APP_API_URL=http://localhost:5000
```

### 5. Start the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

### 6. Access the Application
Open your browser and go to: `http://localhost:3000`

## First Time Usage

1. Click on "Sign up" to create a new account
2. Fill in your name, email, and password
3. After signing up, you'll be automatically logged in
4. Click "New Invoice" to create your first invoice
5. Fill in all the required fields and submit

## Troubleshooting

### Backend won't start
- Make sure port 5000 is not in use
- Check that all dependencies are installed (`npm install` in backend folder)
- Verify the `.env` file exists in the backend folder

### Frontend won't connect to backend
- Ensure the backend is running on port 5000
- Check the `REACT_APP_API_URL` in frontend `.env` file
- Make sure CORS is enabled (it should be by default)

### Database errors
- The SQLite database will be created automatically on first run
- If you encounter issues, delete `backend/database.sqlite` and restart the server

