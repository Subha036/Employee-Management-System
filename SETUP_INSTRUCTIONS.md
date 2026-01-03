# Quick Setup Instructions

## Prerequisites
- Node.js (v14+) installed
- MongoDB running locally OR MongoDB Atlas account

## Step-by-Step Setup

### 1. Backend Setup

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Start MongoDB (if running locally)
# Windows: Make sure MongoDB service is running
# Mac/Linux: mongod

# Start backend server
npm start
# OR for development with auto-reload:
npm run dev
```

Backend will run on: `http://localhost:5000`

### 2. Frontend Setup

Open a NEW terminal window:

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will run on: `http://localhost:5173`

### 3. Access the Application

1. Open browser and go to: `http://localhost:5173`
2. You'll see the login page
3. Enter any email and password (authentication is simplified for demo)
4. Click "Login"
5. You'll be redirected to the Employee Management dashboard

## MongoDB Setup Options

### Option 1: Local MongoDB
1. Install MongoDB Community Edition
2. Start MongoDB service
3. The default connection string in `.env` will work: `mongodb://localhost:27017/employee_management`

### Option 2: MongoDB Atlas (Cloud)
1. Create a free account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get your connection string
4. Update `backend/.env` file:
   ```
   MONGODB_URI=your_atlas_connection_string_here
   ```

## Troubleshooting

### Port 5000 already in use
Edit `backend/.env` and change `PORT=5000` to another port (e.g., `PORT=5001`)

### Port 5173 already in use
Edit `frontend/vite.config.js` and change the port in the server configuration

### MongoDB connection error
- Check if MongoDB is running
- Verify the connection string in `backend/.env`
- For Atlas: Make sure your IP is whitelisted

### CORS errors
- Make sure backend is running on port 5000 (or the port you configured)
- Check the proxy configuration in `frontend/vite.config.js`

## Testing the Application

1. **Add Employee**: Click "Add New Employee" button, fill the form, submit
2. **View Employees**: Go to Employees page to see the list
3. **Search**: Use the search bar to find employees by Employee ID
4. **Pagination**: Use pagination controls at the bottom of the table

## Production Build

### Frontend
```bash
cd frontend
npm run build
```
Build files will be in `frontend/dist/`

### Backend
```bash
cd backend
npm start
```

## Notes

- The application uses localStorage for session management (simplified for demo)
- Images are stored as base64 strings (for production, use cloud storage)
- Password hashing is implemented using bcryptjs
- All API endpoints follow RESTful conventions



