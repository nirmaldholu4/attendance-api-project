# 🗓️ Employee / Faculty Attendance API

A REST API built with **Node.js, Express.js, MongoDB, JWT, bcryptjs and dotenv**.
Faculty members can register, log in and mark their daily attendance securely using JWT authentication.

> Project created for the **Node.js Practical Exam**.

---

## ✨ Features

- Faculty registration
- Faculty login
- Password hashing with bcryptjs
- JWT token generation
- Protected routes using authentication middleware
- Mark faculty attendance
- Get today's attendance
- Filter attendance by date
- API testing with Postman

---

## 🛠️ Technologies Used

| Technology | Purpose |
| --- | --- |
| Node.js | JavaScript runtime |
| Express.js | Create REST APIs |
| MongoDB | Store faculty and attendance data |
| Mongoose | Connect to and work with MongoDB |
| bcryptjs | Hash and compare passwords |
| jsonwebtoken (JWT) | Generate and verify login tokens |
| dotenv | Store environment variables |
| Postman | Test API endpoints |

---

## 📁 Folder Structure

```
attendance-api/
│
├── models/
│   ├── Faculty.js
│   └── Attendance.js
│
├── middleware/
│   └── auth.js
│
├── screenshots/
│
├── .env
├── package.json
├── README.md
└── server.js
```

---

## 🚀 Installation and Setup

### 1. Open the project

Open the `attendance-api` folder in VS Code.

### 2. Install packages

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/attendanceDB
JWT_SECRET=change_this_to_a_long_random_secret
```

> **Note:** Make sure MongoDB is running. If you use MongoDB Atlas, replace `MONGO_URI` with your own connection string.
> Keep your real `.env` file private and never upload secrets to GitHub (add `.env` to `.gitignore`).

### 4. Start the server

```bash
npm start
```

For development with automatic restart:

```bash
npm run dev
```

If the connection is successful, the terminal shows:

```
MongoDB connected successfully
Server running on port 5000
```

**Base URL:** `http://localhost:5000`

---

## 📌 API Endpoints

| # | Method | Endpoint | Auth |
| --- | --- | --- | --- |
| 1 | POST | `/api/faculty/register` | No |
| 2 | POST | `/api/faculty/login` | No |
| 3 | POST | `/api/attendance/mark` | Bearer Token |
| 4 | GET | `/api/attendance/today` | Bearer Token |
| 5 | GET | `/api/attendance?date=YYYY-MM-DD` | Bearer Token |

> In Postman, send request bodies using **Body → raw → JSON**.

### 1. Faculty Registration

**POST** `http://localhost:5000/api/faculty/register`

```json
{
  "name": "Nirmal",
  "email": "nirmal@example.com",
  "password": "123456"
}
```

Creates a faculty account. The password is saved as a bcrypt hash.

### 2. Faculty Login

**POST** `http://localhost:5000/api/faculty/login`

```json
{
  "email": "nirmal@example.com",
  "password": "123456"
}
```

On success, the response contains a **JWT token**. Copy it to use with the protected APIs.

### 3. Add the Authorization Token (Postman)

1. Open the **Authorization** tab.
2. Select **Bearer Token** as the type.
3. Paste the token received from the login API.

### 4. Mark Attendance 🔒

**POST** `http://localhost:5000/api/attendance/mark`

```json
{
  "status": "Present"
}
```

- Allowed values: `Present` or `Absent`.
- If `status` is not provided, it defaults to `Present`.
- Creates or updates the logged-in faculty member's attendance for the current date.

### 5. Get Today's Attendance 🔒

**GET** `http://localhost:5000/api/attendance/today`

Returns all attendance records for today's date.

### 6. Get Attendance by Date 🔒

**GET** `http://localhost:5000/api/attendance?date=2026-12-11`

Change the date in the URL as needed (format: `YYYY-MM-DD`).
Returns all attendance records for the selected date.

---

## 🧪 Suggested Testing Order

1. Start MongoDB.
2. Run `npm install`.
3. Start the server with `npm start`.
4. Register a faculty account.
5. Log in and copy the JWT token.
6. Add the token as a Bearer Token in Postman.
7. Mark attendance.
8. Get today's attendance.
9. Test attendance filtering with another date.

---

## 📸 Screenshots

Create a folder named `screenshots` in the project root and save your screenshots with the names below. GitHub will display them automatically.

### 1. Server Running
![Server Running](attendance-api/screenshots/server-running.png)

### 2. Faculty Login
![Faculty Registration](attendance-api/screenshots/Login.png)

### 3. Faculty Login and JWT Token
![Faculty Login](attendance-api/screenshots/JWT-Token.png)

### 4. Mark Attendance
![Mark Attendance](attendance-api/screenshots/mark-attendance.png)

### 5. Get Today's Attendance
![Today's Attendance](attendance-api/screenshots/today-attendance.png)

### 6. Date-Based Attendance Filter
![Attendance by Date](attendance-api/screenshots/attendance-by-date.png)



---

## ⚠️ Important Notes

- Protected attendance APIs require a valid JWT token.
- The JWT token expires after **1 day**.
- Passwords are hashed before being stored.
- One faculty member can have **one attendance record per date**. Marking attendance again on the same date updates that record.
- The date-filter API requires the date in `YYYY-MM-DD` format.
- The API uses the server's local date when marking and fetching today's attendance.

---

## 👤 Author

**Nirmal Dholu**
Node.js Practical Exam Project — Employee / Faculty Attendance API
