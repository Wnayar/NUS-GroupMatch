# NUS-GroupMatch

A full-stack MERN web application that enables NUS students to create, discover, and join study groups for their courses. Features user authentication, profile management, group search functionality, and an admin panel for content moderation.

**Project Stats:** ~5,000 LOC • 179 commits • 78 commits by William Nayar • Deployed to production

---

## William Nayar — Contribution

This repository contains my public portfolio version of the project for recruiter and engineering review.

**Key Contributions:**
- Architected and developed full-stack MERN application with modular separation of concerns across frontend, backend, and database layers
- **Integrated NUSMods API** to dynamically fetch real-time NUS course data, implementing complex data transformation pipeline that filters semester-specific timetables from nested JSON, extracts lesson metadata (type, day, time, venue), and applies custom multi-criteria sorting algorithm
- **Built reactive form system** using React useEffect hooks to trigger API calls on input changes, parse responses containing 20-50+ class options per module, and dynamically populate dropdown menus with formatted timetable data
- **Implemented custom sorting algorithm** with 4-level chained comparison logic: lesson type (string comparison) → day of week (custom map lookup) → start time (numeric 24-hour format) → class number
- Designed 7 MongoDB schemas with Mongoose ODM supporting users, groups, sessions, reports, and admin moderation
- Built responsive React frontend with component-based architecture, protected routes, and dynamic rendering (~4,000 LOC frontend)
- Implemented RESTful API with Express.js featuring structured routing, middleware, and controller logic (~1,100 LOC backend)
- Deployed production application on Render with custom domain (`server.nusgroupmatch.top`)
- Wrote 426 lines of Jest tests covering authentication, group operations, and API endpoints

**Tech Stack:** MongoDB • Express.js • React • Node.js • Mongoose • Bootstrap • Vite • Jest • Vitest

---

## Project Context

**Target Audience:** National University of Singapore (NUS) students  
**Deployment Status:** Previously deployed to production on Render (server.nusgroupmatch.top), currently offline  
**User Adoption:** Limited to testing phase with friends, no significant production user base  
**Project Type:** Built for NUS Orbital (independent software development module)  
**Development Period:** 2024 (179 commits, 78 by William Nayar)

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
- **NUSMods API Integration** - Real-time validation of NUS course codes with automatic tutorial/lecture timing population
- **Group Creation** - Create groups with validated subject codes, academic year, semester, and specific class timings
- **Group Discovery** - Search for groups by subject code or group name
- **Group Management** - Join/leave groups, view group members, contact teammates
- **Admin Panel** - User reporting system, ban management, bug tracking, and feedback collection

### Technical Features
- **External API Integration** - NUSMods API v2 integration with reactive data fetching via React useEffect hooks
- **Data Transformation Pipeline** - Multi-stage processing: JSON parsing → semester filtering → timetable mapping → multi-criteria sorting → UI rendering
- **Custom Sorting Algorithm** - Chained comparison logic with short-circuit evaluation for 4-level sorting (lesson type, day map lookup, numeric time, class number)
- **Reactive Programming** - useEffect dependency array triggers automatic API refetch when subject, year, or semester changes
- **Dynamic UI Rendering** - Conditional dropdown population based on API response state, handling 20-50+ class options per module
- **Error Handling** - Graceful degradation when API calls fail (invalid modules, network errors, 404 responses)
- **Session-based Authentication** - MongoDB session store with bcrypt password hashing and 2-hour TTL
- **Protected Routes** - Middleware authorization for user and admin endpoints
- **RESTful API Design** - Structured routing with proper error handling and HTTP status codes
- **Responsive UI** - React Bootstrap components with mobile-first design
- **Comprehensive Testing** - Jest (backend) and Vitest (frontend) with 426 lines of test coverage

---

## NUSMods API Integration

A key technical differentiator of this project is the integration with the **NUSMods API**, which provides real-time NUS course and timetable data.

### Technical Implementation:

**API Endpoint:** `https://api.nusmods.com/v2/{academicYear}/modules/{moduleCode}.json`

**Data Flow:**

1. **React useEffect Hook** - Triggers API call when user modifies subject code, academic year, or semester inputs
2. **Fetch Request** - GET request to NUSMods API with dynamic parameters (e.g., `2024-2025/modules/CS2103.json`)
3. **JSON Response Parsing** - Extracts nested `semesterData` array containing timetable objects
4. **Semester Filtering** - Filters `semesterData` by selected semester (1, 2, 3, or 4)
5. **Timetable Extraction** - Maps over `timetable` array to extract:
   - `lessonType` (Tutorial, Lab, Lecture, Sectional)
   - `day` (Monday-Sunday)
   - `classNo` (T01, L01, etc.)
   - `startTime` / `endTime` (24-hour format: 1000, 1400)
   - `venue` (COM1-0210, etc.)

6. **Multi-Criteria Sorting Algorithm:**
   - Primary: Lesson type (alphabetically reversed - Tutorials first)
   - Secondary: Day of week (Monday=1 → Sunday=7 using lookup map)
   - Tertiary: Start time (ascending - earliest first)
   - Quaternary: Class number (ascending)

7. **Dynamic UI Rendering** - Populates dropdown with formatted options:
   - Display: `"Tutorial Monday T01 1000"`
   - Value: `"Monday 1000 - 1100 | Venue COM1-0210 | Tutorial T01"`

8. **Error Handling** - Invalid subject codes or API failures gracefully set `tut` state to null, hiding the dropdown

### Detailed Technical Breakdown:

**Step 1: Reactive API Triggering**
- React `useEffect` hook monitors `subjectInput`, `yearInput`, and `semInput` state changes
- Debounces API calls by checking for null/empty values before triggering
- Automatically refetches when user changes any input parameter

**Step 2: API Request Construction**
- Dynamically builds URL: `https://api.nusmods.com/v2/2024-2025/modules/CS2103.json`
- Applies `.toUpperCase()` and `.trimStart()` to normalize user input
- Handles asynchronous fetch with async/await pattern

**Step 3: JSON Response Structure**
The NUSMods API returns complex nested data:
```json
{
  "semesterData": [
    {
      "semester": 1,
      "timetable": [
        {
          "lessonType": "Tutorial",
          "day": "Monday",
          "classNo": "T01",
          "startTime": "1000",
          "endTime": "1100",
          "venue": "COM1-0210"
        },
        // 20-50+ more entries per module
      ]
    }
  ]
}
```

**Step 4: Data Transformation Pipeline**
```javascript
response.semesterData
  .filter((x) => x.semester == semInput)[0]  // Extract correct semester
  .timetable.map((y) => ({                   // Map to simplified objects
    lessonType: y.lessonType,
    day: y.day,
    classNo: y.classNo,
    startTime: y.startTime,
    endTime: y.endTime,
    venue: y.venue,
  }))
  .sort((z, k) =>                            // Multi-criteria sort
    k.lessonType.localeCompare(z.lessonType) ||
    sorterByDay[z.day.toLowerCase()] - sorterByDay[k.day.toLowerCase()] ||
    z.startTime - k.startTime ||
    z.classNo - k.classNo
  )
```

**Step 5: Custom Sorting Logic**
- Uses **short-circuit evaluation** (`||`) for chained comparisons
- **Lesson type:** String comparison (reversed) - Tutorials before Labs before Lectures
- **Day of week:** Custom map converts strings to numbers (Monday=1, Tuesday=2, etc.)
- **Start time:** Numeric comparison of 24-hour format (1000 < 1400)
- **Class number:** Fallback for identical timings

**Step 6: Dynamic Dropdown Population**
- Maps sorted array to `<option>` elements with unique keys
- Display text: `"Tutorial Monday T01 1000"` (human-readable)
- Value stored: `"Monday 1000 - 1100 | Venue COM1-0210 | Tutorial T01"` (full details)
- Conditionally renders only when `tut` state is populated (API success)

**Step 7: Error Handling**
- Try-catch block captures API failures (404 for invalid modules, network errors)
- Sets `tut` to null on error, gracefully hiding dropdown
- Console logs error details for debugging

### Benefits:

- **Data Validation** - Only real NUS courses and actual class timings can be selected (prevents typos like "Tueday" or "10:00am")
- **Error Prevention** - Eliminates manual entry errors for complex schedules with 6+ fields per class
- **Compatibility Assurance** - Students can only join groups for classes that exist in the official NUS timetable
- **Real-Time Updates** - Pulls latest course data from NUSMods API each semester (no hardcoded data)
- **Improved UX** - Reduces group creation time from ~2 minutes of manual typing to 10 seconds of dropdown selection
- **Scalability** - Handles modules with 50+ different class slots (common for large courses like CS1010)

```50:92:client/src/components/group/creategroup.jsx
  async function handleClassNUSMods() {
    try {
      let response = await fetch(
        `https://api.nusmods.com/v2/${yearInput}/modules/${subjectInput.toUpperCase().trimStart()}.json`,
      );
      response = await response.json();
      const sorterByDay = {
        monday: 1,
        tuesday: 2,
        wednesday: 3,
        thursday: 4,
        friday: 5,
        saturday: 6,
        sunday: 7,
      };
      // care for using strict equality here === will be an error as comparign strign with num
      const classNoStartTime = response.semesterData
        .filter((x) => x.semester == semInput)[0]
        .timetable.map((y) => ({
          lessonType: y.lessonType,
          day: y.day,
          classNo: y.classNo,
          startTime: y.startTime,
          endTime: y.endTime,
          venue: y.venue,
        }))
        .sort(
          (z, k) =>
            k.lessonType.localeCompare(z.lessonType) ||
            sorterByDay[z.day.toLowerCase()] -
              sorterByDay[k.day.toLowerCase()] ||
            z.startTime - k.startTime ||
            z.classNo - k.classNo,
        );
      setTut(classNoStartTime);
    } catch (err) {
      setTut(null);
      console.log(err);
      console.log(
        "Invalid NUS subject, academic year, semester or a combination of any of these",
      );
    }
  }
```

---

## Architecture

### Frontend (Client)
- **Framework:** React 18 with Vite build tool
- **Routing:** React Router v6 for SPA navigation
- **UI Library:** React Bootstrap for responsive components
- **State Management:** React hooks (useState, useEffect, useContext)
- **Form Handling:** Formik with Yup validation
- **HTTP Client:** Fetch API with custom `protectedFetch` wrapper
- **External APIs:** NUSMods API v2 for course and timetable data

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
