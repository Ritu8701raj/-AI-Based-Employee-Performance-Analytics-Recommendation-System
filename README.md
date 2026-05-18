# MERN Stack Employee Management System with AI Integration

This project is a complete full-stack web application for managing employees, featuring an AI integration for automated employee insights.

## Technologies Used

- **Frontend**: React, Vite, Vanilla CSS (Premium Glassmorphic UI)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB, Mongoose
- **Authentication**: JWT (JSON Web Tokens), bcryptjs
- **AI Integration**: OpenAI / OpenRouter (GPT-3.5 or equivalent)

## Features

- User (Admin/HR) Registration and Login
- Protected Dashboard Route
- Complete Employee CRUD Operations
- Search and Filter by Name/Department
- Dynamic AI Insights for Employees (Promotions, Training, Feedback)
- Beautiful, Responsive UI with Micro-animations

## Setup Instructions

### 1. Backend Setup

1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` folder with the following variables:
   ```
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_super_secret_key
   OPENAI_API_KEY=your_openai_api_key (or OPENROUTER_API_KEY)
   NODE_ENV=development
   ```
4. Start the backend server:
   ```bash
   npm run dev
   ```

### 2. Frontend Setup

1. Navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

## API Endpoints

### Auth
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user and get token

### Employees
- `GET /api/employees` - Get all employees
- `POST /api/employees` - Add a new employee
- `GET /api/employees/search?department=Finance` - Search/Filter employees
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

### AI
- `POST /api/ai/recommend` - Get AI recommendation for a specific employee ID

## Git and Deployment
- Ensure you have Git installed.
- Run `git init` in the root folder, add files, and commit.
- For deployment, you can use Render for both Frontend (Static Site/Node) and Backend (Web Service). Ensure you set the environment variables in Render's dashboard.
