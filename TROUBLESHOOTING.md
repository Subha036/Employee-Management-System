# Troubleshooting: Employee Not Adding

## Common Issues and Solutions

### Issue 1: Backend Server Not Running

**Check:**
- Open a new terminal
- Navigate to `backend` folder
- Run: `npm start` or `node server.js`
- You should see: "Server is running on port 5000"

**Solution:**
```bash
cd backend
npm start
```

### Issue 2: MongoDB Not Connected

**Symptoms:**
- Backend shows: "MongoDB connection error"
- Employee not saving to database

**Solutions:**

**Option A: Install and Start MongoDB Locally**
1. Download MongoDB from https://www.mongodb.com/try/download/community
2. Install MongoDB
3. Start MongoDB service:
   - Windows: Open Services → Find "MongoDB" → Start
   - Or run: `mongod` in terminal

**Option B: Use MongoDB Atlas (Cloud - Free)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a cluster
4. Get connection string
5. Update `backend/.env`:
   ```
   MONGODB_URI=your_atlas_connection_string_here
   ```

### Issue 3: Backend and Frontend Not Communicating

**Check:**
1. Backend running on: `http://localhost:5000`
2. Frontend running on: `http://localhost:5173`
3. Open browser console (F12)
4. Check for CORS errors or network errors

**Solution:**
- Make sure both servers are running
- Check browser console for errors
- Verify API calls in Network tab

### Issue 4: Form Validation Errors

**Check:**
- All required fields are filled
- Email format is correct
- Employee ID is unique (not already used)
- Date of Birth is selected
- Salary is a number

### Issue 5: Check Browser Console

**Steps:**
1. Open browser (F12)
2. Go to Console tab
3. Try adding employee
4. Look for error messages
5. Share the error message

## Quick Test

1. **Test Backend:**
   - Open: http://localhost:5000/api/health
   - Should show: `{"success":true,"message":"Server is running"}`

2. **Test Frontend:**
   - Open: http://localhost:5173
   - Should show login page

3. **Test API:**
   - Open browser console (F12)
   - Go to Network tab
   - Try adding employee
   - Check if POST request to `/api/employees/add` is made
   - Check response status (should be 201)

## Step-by-Step Fix

1. **Stop all running servers** (Ctrl+C in terminals)

2. **Start MongoDB:**
   ```bash
   # Windows: Start MongoDB service
   # Or run: mongod
   ```

3. **Start Backend:**
   ```bash
   cd backend
   npm start
   ```
   Wait for: "MongoDB connected successfully" and "Server is running on port 5000"

4. **Start Frontend (new terminal):**
   ```bash
   cd frontend
   npm run dev
   ```

5. **Test:**
   - Open http://localhost:5173
   - Login
   - Try adding employee
   - Check browser console for errors

## Still Not Working?

Share:
1. Error message from browser console (F12 → Console)
2. Error message from backend terminal
3. Network tab showing the API request/response



