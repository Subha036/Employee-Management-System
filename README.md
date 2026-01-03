<<<<<<< HEAD
# Employee-Management-System
=======
# Employee Management System

A full-stack MERN (MongoDB, Express, React, Node.js) application for managing employees with a modern UI built using Bootstrap and custom CSS.

## Features

- ✅ Employee CRUD operations
- ✅ Search employees by Employee ID
- ✅ Responsive design matching the provided screenshots
- ✅ Action-Service-Repository architecture pattern
- ✅ Redux Toolkit for state management
- ✅ React Router for navigation
- ✅ Bootstrap 5 for UI components
- ✅ jQuery for DOM effects

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- Action → Service → Repository pattern
- bcryptjs for password hashing

### Frontend
- React 18
- Redux Toolkit
- React Router v6
- Axios for API calls
- Bootstrap 5
- jQuery
- Vite (build tool)
- Google Fonts (Poppins)

## Project Structure

```
Employee Management System/
├── backend/
│   ├── actions/
│   │   └── employeeAction.js
│   ├── models/
│   │   └── Employee.js
│   ├── repositories/
│   │   └── employeeRepository.js
│   ├── routes/
│   │   └── employeeRoutes.js
│   ├── services/
│   │   └── employeeService.js
│   ├── .env
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AddEmployeeForm.jsx
│   │   │   ├── EmployeeTable.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── Sidebar.jsx
│   │   ├── pages/
│   │   │   ├── AddEmployee.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── DepartmentsPage.jsx
│   │   │   ├── EmployeeList.jsx
│   │   │   ├── LeavesPage.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── SalaryPage.jsx
│   │   │   └── SettingsPage.jsx
│   │   ├── store/
│   │   │   ├── slices/
│   │   │   │   └── employeeSlice.js
│   │   │   └── store.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas connection string)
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

3. Create a `.env` file in the backend directory (already created, but update if needed):
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/employee_management
JWT_SECRET=your_secret_key_here
```

4. Make sure MongoDB is running on your system. If using MongoDB Atlas, update the `MONGODB_URI` in `.env`.

5. Start the backend server:
```bash
npm start
```

For development with auto-reload:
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

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## API Endpoints

### Employee Endpoints

- `POST /api/employees/add` - Add a new employee
- `GET /api/employees/list` - Get all employees
- `GET /api/employees/:id` - Get employee by ID
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee
- `GET /api/employees/search?empId=xxx` - Search employees by Employee ID

## Usage

1. Start both backend and frontend servers
2. Open your browser and navigate to `http://localhost:5173`
3. You'll see the login page. Enter any email and password to login (authentication is simplified for demo)
4. After login, you'll be redirected to the Employee List page
5. Click "Add New Employee" to add a new employee
6. Use the search bar to search employees by Employee ID
7. Use action buttons (View, Edit, Salary, Leave) for each employee

## Employee Model

```javascript
{
  name: String (required),
  email: String (required, unique),
  empId: String (required, unique),
  gender: String (enum: ['Male', 'Female', 'Other']),
  dob: Date (required),
  maritalStatus: String (enum: ['Single', 'Married', 'Divorced', 'Widowed']),
  designation: String (required),
  department: String (required),
  salary: Number (required, min: 0),
  password: String (required, hashed),
  image: String (optional)
}
```

## Architecture Pattern

The backend follows the **Action-Service-Repository** pattern:

- **Repository Layer**: Handles all database operations
- **Service Layer**: Contains business logic and validation
- **Action Layer**: Handles HTTP requests and responses

This separation ensures clean code, easy testing, and maintainability.

## Features Implemented

✅ Login page matching screenshot
✅ Add Employee form with two-column layout
✅ Employee table with search functionality
✅ Action buttons (View, Edit, Salary, Leave) with proper colors
✅ Sidebar navigation
✅ Responsive design
✅ Redux state management
✅ RESTful API with proper error handling
✅ Password hashing
✅ Image upload support (base64)

## Notes

- The login authentication is simplified for demo purposes. In production, implement proper JWT authentication.
- Image uploads are stored as base64 strings. For production, consider using cloud storage (AWS S3, Cloudinary, etc.).
- The application uses localStorage for session management. For production, use proper session management or JWT tokens.

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running: `mongod` or start MongoDB service
- Check the `MONGODB_URI` in `.env` file
- If using MongoDB Atlas, ensure your IP is whitelisted

### Port Already in Use
- Change the PORT in `.env` file for backend
- Update the proxy URL in `frontend/vite.config.js` if you change the backend port

### CORS Issues
- The backend has CORS enabled. If you still face issues, check the CORS configuration in `server.js`

## License

This project is open source and available for educational purposes.



>>>>>>> c4e76fa (EMS Backend)
