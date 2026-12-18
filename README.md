# TaskFlow – MERN Task Management System

TaskFlow is a full-stack task management application developed using the MERN stack. It helps users organize, manage, and track their daily tasks through a simple and responsive dashboard.

## Features

- Create new tasks.
- View all tasks.
- Edit existing tasks.
- Delete tasks.
- Set task status: Pending, In Progress, Completed.
- Set task priority: Low, Medium, High.
- Assign due dates.
- Search tasks by title or description.
- Filter tasks by status.
- Dashboard statistics for task tracking.
- Store task data in MongoDB.

## Technology Stack

**Frontend**
- React.js
- Vite
- Axios
- CSS
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

**Development Tools**
- Visual Studio Code
- Postman
- Git and GitHub
- Code0 VS Code Extension

## Project Structure

```text
TaskFlow/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd TaskFlow
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 3. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the application at:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/:id` | Retrieve a task by ID |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Testing

The backend APIs were tested using Postman.

- GET request: Successfully retrieved tasks.
- POST request: Successfully created a task.
- PUT request: Successfully updated a task.
- DELETE request: Successfully deleted a task.
- MongoDB Atlas: Verified stored task records.

## Code0 Usage

The Code0 VS Code extension is used during development to assist with selected coding and debugging activities. Specific activities, independent verification, and outcomes will be documented based on actual usage.

## Screenshots

Screenshots of the application and its functionality will be added here.

## Future Enhancements

- User authentication and authorization.
- Task deadlines and reminders.
- Task sorting.
- Improved dashboard analytics.

## Author

Developed as a MERN Stack Software Developer Internship Assessment Project.