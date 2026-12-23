
# 🚀 CollabSphere

### A Team Collaboration and Project Management Platform

CollabSphere is a full-stack team collaboration application designed to help teams manage projects, organize tasks, share files, maintain project notes, and communicate with team members in one place.

It provides a centralized workspace where users can collaborate and keep their project activities organized.

---

## ✨ Features

### 📊 Project Management
- Create and manage multiple projects.
- Edit and delete projects.
- Add registered users as project members.
- Assign Editor and Viewer roles.
- Manage project team members.

### ✅ Task Management
- Create, edit, and delete tasks.
- Set task priorities and statuses.
- Assign tasks to team members.
- Add due dates to tasks.
- Track completed and pending tasks.

### 📅 Calendar
- View tasks according to their due dates.
- Navigate between months.
- Select dates to view scheduled tasks.
- Track upcoming project deadlines.

### 👥 Team Management
- Add registered users to projects using their email addresses.
- Assign Editor or Viewer roles.
- View project team members.
- Remove members from projects.

### 💬 Team Messaging
- Project-wise team conversations.
- Send and receive messages.
- View sender information and message timestamps.
- Store messages in MongoDB.
- Access previous conversation history.
- Periodically refresh messages to display new conversations.

### 📝 Project Notes
- Create project-specific notes.
- Edit existing notes.
- Delete notes.
- Store notes in MongoDB.
- Keep project information organized.

### 📁 File Management
- Upload files to projects.
- View uploaded file names and sizes.
- See who uploaded a file.
- Delete uploaded files.
- Organize files according to projects.

### 🔐 Authentication
- User registration and login.
- JWT-based authentication.
- Password hashing using bcryptjs.
- Protected backend routes.

---

## 📸 Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Task Management
![Tasks](screenshots/tasks.png)

### Calendar
![Calendar](screenshots/calendar.png)

### Team Management
![Team](screenshots/team.png)

### Team Messaging
![Messages](screenshots/messages.png)

### Project Notes
![Notes](screenshots/notes.png)

### File Management
![Files](screenshots/files.png)


## 🛠️ Tech Stack

### Frontend
- React.js
- JavaScript
- Vite
- React Router
- HTML5
- CSS3
- Lucide React
- React Markdown

### Backend
- Node.js
- Express.js
- REST APIs
- JWT Authentication
- bcryptjs
- Multer

### Database
- MongoDB
- Mongoose

### AI Integration
- Google Gemini API (backend integration)

### Tools
- Visual Studio Code
- Git and GitHub
- Postman
- MongoDB Atlas

---

## 📂 Project Structure

```text
CollabSphere/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       │   ├── dashboard/
│       │   └── pages/
│       ├── pages/
│       ├── api.js
│       ├── App.jsx
│       ├── Dashboard.jsx
│       ├── App.css
│       └── main.jsx
│
├── server/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/kanishthajain26-sys/CollabSphere.git
```

### 2. Navigate to the Project Directory

```bash
cd CollabSphere
```

### 3. Install Frontend Dependencies

```bash
cd client
npm install
```

### 4. Install Backend Dependencies

Open another terminal:

```bash
cd server
npm install
```

### 5. Configure Environment Variables

Create a `.env` file inside the `server` folder.

Add the following variables:

```env
PORT=5002

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

GEMINI_API_KEY=your_gemini_api_key
```

Replace the placeholder values with your own credentials.

Do not upload your `.env` file or API keys to GitHub.

`GEMINI_API_KEY` is only needed when using the Gemini API endpoints.

### 6. Start the Backend Server

From the server directory:

```bash
npm run dev
```

The backend will run at:

```text
http://localhost:5002
```

### 7. Start the Frontend

Open another terminal:

```bash
cd client
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

**Note:** The local frontend API URLs in `client/src/api.js` and `client/src/Dashboard.jsx` should point to `http://localhost:5002/api`. For deployment, configure them to use your deployed backend URL.

---

## 🔗 API Overview

The backend provides REST API endpoints for:

| API Route | Description |
|---|---|
| `/api/auth` | User authentication |
| `/api/projects` | Project management |
| `/api/tasks` | Task management |
| `/api/notes` | Project notes |
| `/api/files` | File management |
| `/api/messages` | Team messaging |
| `/api/gemini` | AI-related endpoints |

Protected routes require a valid JWT token.

---

## 🔒 Project Permissions

CollabSphere supports project-based access control.

| Role | Permissions |
|---|---|
| Owner | Manage project and team members |
| Editor | Collaborate and manage project notes |
| Viewer | View project notes without editing |

Only registered users can be added to projects.

---

## 🌟 Future Improvements

- WebSocket-based instant messaging.
- Real-time notifications.
- Advanced task assignment and filtering.
- Improved file previews and downloads.
- Additional collaboration features.
- Enhanced dashboard analytics.

---

## 👩‍💻 Developer

**Kanishtha Jain**

Aspiring Full Stack Developer

Interested in building practical web applications and solving real-world problems through technology.

---

## 📌 Project Status

CollabSphere is an actively developed full-stack project.

Built with React.js, Node.js, Express.js, and MongoDB.

---

⭐ If you find this project interesting, feel free to explore the repository!
