# NUS-GroupMatch

A full-stack MERN web application that enables NUS students to create, discover, and join study groups for their courses. Features user authentication, profile management, group search functionality, and an admin panel for content moderation.

---

## William Nayar — Contribution

This repository contains my public portfolio version of the project for recruiter and engineering review.

**Key Contributions:**
- Developed full-stack MERN application with modular architecture separating frontend, backend, and database layers
- Implemented RESTful API with Express.js using structured routing, middleware, and controller patterns
- Designed MongoDB schemas with Mongoose ODM for users, groups, sessions, and admin features
- Built responsive React frontend with React Router, Bootstrap UI, and protected route authentication
- Integrated session-based authentication with bcrypt password hashing and MongoDB session store
- Deployed production application on Render with custom domain configuration

**Tech Stack:** MongoDB • Express.js • React • Node.js • Mongoose • Bootstrap • Vite

---

## Collaboration

This project was developed collaboratively with:

**Nicholas Tan**  
GitHub: https://github.com/NicholasT1

---

## Features

### Core Functionality
- **User Authentication** - Secure signup/login with session management and password hashing
- **User Profiles** - Display names, Telegram handles, course info, year of study, and bio
- **Group Creation** - Create groups with subject code, academic year, semester, and tutorial timings
- **Group Discovery** - Search for groups by subject code or group name
- **Group Management** - Join/leave groups, view group members, contact teammates
- **Admin Panel** - User reporting system, ban management, bug tracking, and feedback collection

### Technical Features
- Session-based authentication with MongoDB session store
- Protected routes with middleware authorization
- RESTful API design with proper error handling
- Responsive UI with React Bootstrap components
- Real-time form validation with Formik and Yup
- Comprehensive test coverage with Jest (backend) and Vitest (frontend)

---

## Architecture

### Frontend (Client)
- **Framework:** React 18 with Vite build tool
- **Routing:** React Router v6 for SPA navigation
- **UI Library:** React Bootstrap for responsive components
- **State Management:** React hooks (useState, useEffect, useContext)
- **Form Handling:** Formik with Yup validation
- **HTTP Client:** Fetch API with custom `protectedFetch` wrapper

### Backend (Server)
- **Runtime:** Node.js with Express.js framework
- **API Design:** RESTful endpoints with structured routing
- **Authentication:** Express-session with bcrypt password hashing
- **Middleware:** CORS, session management, route protection, admin authorization
- **Database:** MongoDB Atlas with Mongoose ODM
- **Session Store:** connect-mongo for persistent sessions

### Database Schema
- **Users** - Credentials, profiles, contact info
- **Groups** - Subject, members, year, semester, tutorial times
- **Sessions** - Express session data with TTL
- **Reports** - User reports for moderation
- **Feedback** - Bug reports and feature suggestions

---

## Setup Instructions

### Prerequisites

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/en/download/prebuilt-installer)
- **MongoDB** - Connection string required (MongoDB Atlas recommended)

Verify Node.js installation:
```bash
node -v
npm -v
```

### Installation

1. **Clone the repository:**
```bash
git clone https://github.com/NicholasT1/NUS-GroupMatch.git
cd NUS-GroupMatch
```

2. **Install dependencies:**

Open two terminals:

**Terminal 1 (Server):**
```bash
cd server
npm install
```

**Terminal 2 (Client):**
```bash
cd client
npm install
```

3. **Configure environment variables:**

Create `server/config.env` with your MongoDB connection string and settings.

### Running Locally

**Terminal 1 - Start Backend:**
```bash
cd server
npm run server
```

Expected output:
```
Mongoose connected
Server listening on port 5050
```

**Terminal 2 - Start Frontend:**
```bash
cd client
npm run dev
```

Expected output:
```
VITE v5.x.x  ready in xxx ms
➜  Local:   http://localhost:5173/
```

Open `http://localhost:5173` in your browser to access the application.

---

## Testing

### Backend Tests
```bash
cd server
npm test              # Run tests
npm run testcoverage  # Run with coverage report
```

### Frontend Tests
```bash
cd client
npm test              # Run tests
npm run coverage      # Run with coverage report
```

---

## API Endpoints

### Authentication
- `POST /` - Login
- `POST /signup` - Register new user
- `POST /logout` - Logout
- `POST /checkUsername` - Validate username availability
- `POST /checkEmail` - Validate email availability
- `PATCH /user/changepassword` - Change password

### User Profile
- `GET /user/profile` - Get own profile
- `GET /view/:username` - View other user's profile
- `PATCH /user/profile/update` - Update profile
- `POST /reportUser` - Report a user

### Groups
- `GET /showMyGroups` - Get user's groups
- `GET /showGroup/:groupName` - Search by group name
- `GET /showGroupsBySubject/:subject` - Search by subject code
- `POST /createGroup` - Create new group
- `PATCH /joinGroup` - Join existing group
- `PATCH /leaveGroup` - Leave group
- `DELETE /deleteGroup/:groupName` - Delete group (last member only)
- `POST /group/findMembers` - Get member details

### Admin
- `GET /reports` - View user reports
- `GET /bugs` - View bug reports
- `GET /generalImprovements` - View feature suggestions
- `POST /banUser` - Ban user
- `DELETE /deleteReport/:reportId` - Delete report
- `DELETE /deleteUser/:userName` - Delete user account

---

## Deployment

This application was previously deployed on **Render** with the following configuration:

- **Backend:** `https://server.nusgroupmatch.top`
- **Frontend:** Deployed separately with custom domain
- **Database:** MongoDB Atlas (cloud-hosted)

### Deployment Notes
- The `deployMain` branch contains production-ready code
- CORS configured for production domain
- Session cookies configured for HTTPS
- Alert handling for Render cold starts (free tier)

---

## Project Structure

```
NUS-GroupMatch/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── authentication/
│   │   │   ├── dashboard/
│   │   │   ├── group/
│   │   │   ├── userProfile/
│   │   │   ├── admin/
│   │   │   └── general/
│   │   ├── wrapper/        # Context providers
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/                 # Express backend
│   ├── controllers/        # Business logic
│   ├── routes/            # API routes
│   ├── schemas/           # Mongoose models
│   ├── __tests__/         # Jest tests
│   ├── server.js          # Entry point
│   └── package.json
│
└── README.md
```

---

## Known Limitations

- **No algorithmic matching** - Users manually search and join groups (not automated team formation)
- **No pagination** - All search results loaded at once (performance impact at scale)
- **No database indexes** - Queries perform full collection scans
- **Scalability** - Optimized for ~500-1,000 active users; would require optimization for larger deployments
- **N+1 query patterns** - Nested loops for fetching member display names

---

## Future Enhancements

- Implement matching algorithm based on user preferences and compatibility
- Add pagination and infinite scroll for search results
- Create database indexes on frequently queried fields
- Add real-time notifications for group invites
- Implement group chat functionality
- Add email verification for signups
- Optimize query performance with aggregation pipelines

---

## License

This project is part of an academic portfolio and is available for review purposes.

---

## Author

**William Nayar**  
Computer Science, National University of Singapore  
Software Engineering Specialization  
GitHub: https://github.com/Wnayar
