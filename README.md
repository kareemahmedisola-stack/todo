# TaskFlow — Simple Todo App

A simple full-stack todo app built for learning purposes. Users can register, log in, and manage their own personal todo list.

## Features

- User registration & login (JWT authentication)
- Personal dashboard with user info
- Add, edit, complete, and delete todos
- Logout
- Accessible frontend (screen-reader friendly, keyboard navigable)

## Tech Stack

**Frontend:** HTML, CSS, JavaScript (vanilla, no frameworks)
**Backend:** Node.js, Express
**Database:** MongoDB (via Mongoose)
**Auth:** JWT (JSON Web Tokens) + bcrypt for password hashing

## Project Structure

```
todo-app/
├── backend/
│   ├── controllers/   # Request handling logic
│   ├── models/         # Mongoose schemas (User, Todo)
│   ├── routes/         # API route definitions
│   ├── middleware/     # JWT auth middleware
│   └── server.js        # App entry point
└── frontend/
    ├── login.html
    ├── register.html
    ├── dashboard.html
    ├── css/
    └── js/
```

## Getting Started

### Backend

```bash
cd backend
npm install
cp .env.example .env   # then fill in MONGO_URI and JWT_SECRET
npm start
```

### Frontend

Just open `frontend/login.html` in a browser, or serve the folder with any static server (e.g. VS Code's "Live Server" extension).

> Update `API_BASE_URL` in `frontend/js/config.js` if your backend isn't running on `https://todos-zob9.onrender.com`.

## API Endpoints

| Method | Endpoint            | Access  | Description           |
|--------|---------------------|---------|------------------------|
| POST   | `/api/auth/register`| Public  | Create an account      |
| POST   | `/api/auth/login`    | Public  | Log in                 |
| GET    | `/api/auth/me`       | Private | Get current user       |
| POST   | `/api/auth/logout`   | Private | Logout                 |
| GET    | `/api/todos`         | Private | List your todos        |
| POST   | `/api/todos`         | Private | Create a todo          |
| PUT    | `/api/todos/:id`     | Private | Update a todo          |
| DELETE | `/api/todos/:id`     | Private | Delete a todo          |

Private routes require a header: `Authorization: Bearer <token>`

## Notes

- This is a learning project — CORS is fully open (`origin: true`) to make it easy to test from any frontend/origin.
- Passwords are hashed with bcrypt; never stored in plain text.
