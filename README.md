# TaskFlow – MERN Task Management System

TaskFlow is a full-stack task management application developed using the MERN stack. It helps users organize, manage, and track their daily tasks through a simple and responsive dashboard.

## Features

- Create, view, edit, and delete tasks.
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
├── screenshots/
│   └── dashboard.png
├── .gitignore
└── README.md
```

## Application Screenshot

The application dashboard screenshot is available here:

![TaskFlow Dashboard](screenshots/dashboard.png)

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/hemasrinemali25-dev/TaskFlow.git
cd TaskFlow
```

### 2. Backend setup

Open a terminal in the project folder:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB connection string.

Start the backend:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 3. Frontend setup

Open a second terminal in the project root folder:

```bash
cd frontend
npm install
npm run dev
```

Open the application at:

`http://localhost:5173`

Both the backend and frontend servers must be running to use the application.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/:id` | Retrieve a task by ID |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Testing

The application was manually tested using Postman and the browser.

**Backend API Testing**
- Successfully created and retrieved tasks.
- Tested task updates and deletion.
- Verified invalid task IDs.
- Tested missing task titles.
- Tested invalid status and priority values.
- Verified appropriate API responses.

**Frontend Testing**
- Tested task creation, editing, and deletion.
- Verified search and status filtering.
- Checked due-date persistence after refreshing the page.
- Tested backend connection failure and recovery.
- Tested the responsive layout using Chrome DevTools at 400px width.

The tested application workflows worked as expected.

## Code0 Usage

Four Code0 activities were performed during development and code review.

### Activity 1: Mongoose Schema Review

- **File reviewed:** `backend/models/Task.js`
- **Code0 assistance:** Reviewed the Task schema fields, validation rules, default values, and timestamps.
- **Additional findings:** Identified possible improvements involving due-date validation, task ownership, update validation, database indexing, and test coverage.
- **Independent verification:** Cross-checked suggestions against `taskRoutes.js`, `App.jsx`, and `server.js`.
- **Outcome:** Understood the existing schema and identified potential improvements without making unnecessary code changes.

### Activity 2: API Routes and Security Review

- **File reviewed:** `backend/routes/taskRoutes.js`
- **Code0 assistance:** Reviewed all five CRUD endpoints, ObjectId validation, request validation, and error handling.
- **Additional findings:** Identified possible improvements involving request-body allowlists, error responses, authentication, authorization, pagination, CORS restrictions, and rate limiting.
- **Independent verification:** Cross-checked the route implementation against the Task model and Express server configuration.
- **Outcome:** Confirmed that all five CRUD operations are implemented and identified security and reliability improvements. No code was modified.

### Activity 3: React Frontend Code Review

- **File reviewed:** `frontend/src/App.jsx`
- **Code0 assistance:** Reviewed React state management, useEffect, Axios requests, CRUD operations, search, filtering, and dashboard statistics.
- **Additional findings:** Identified possible improvements involving duplicate submissions, API configuration, error handling, form validation, and concurrent requests.
- **Independent verification:** Cross-checked component behavior against the backend API routes and React StrictMode configuration.
- **Outcome:** Understood the frontend data flow and identified usability and reliability improvements. No code was modified.

### Activity 4: Test Case and Edge Case Analysis

- **Scope reviewed:** Backend CRUD APIs and React frontend.
- **Code0 assistance:** Generated manual test cases covering positive scenarios, negative scenarios, validation, search, filtering, and error handling.
- **Additional findings:** Identified edge cases involving whitespace-only titles, invalid dates, malformed task IDs, database failures, and duplicate submissions.
- **Independent verification:** Compared the suggested expected results with the existing Mongoose schema, Express routes, and React frontend behavior.
- **Manual testing performed:** Tested task creation, retrieval, invalid IDs, missing titles, invalid status and priority values, task updates, deletion, search, status filtering, due-date persistence, and backend error handling and recovery.
- **Responsive testing:** Tested the dashboard, task cards, and Add Task form using Chrome DevTools at 400px width.
- **Outcome:** Prepared a structured testing checklist and verified the main application workflows in the tested scenarios. No code was modified by Code0.

## Known Limitations

- User authentication and authorization are not currently implemented.
- Tasks are stored in a shared collection rather than being associated with individual users.
- The application currently uses a local backend URL and requires the backend and MongoDB connection to be configured before running.
- Automated test suites have not been implemented; functionality was verified through manual Postman and browser testing.
- The application has not been deployed to a public hosting platform.

## Future Enhancements

- User authentication and authorization.
- Task deadlines and reminders.
- Task sorting.
- Improved dashboard analytics.

## Author

Developed as a MERN Stack Software Developer Internship Assessment Project.