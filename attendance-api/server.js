require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const Faculty = require("./models/Faculty");
const Attendance = require("./models/Attendance");
const auth = require("./middleware/auth");

const app = express();
app.use(express.json());

// Convert a date to YYYY-MM-DD. If no date is supplied, use today's date.
function getDateKey(value) {
  const date = value ? new Date(value) : new Date();

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  // Use the server's local calendar date.
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

app.get("/", (req, res) => {
  res.json({ message: "Employee Attendance API is running" });
});

// FACULTY REGISTRATION
// Create a faculty account before testing login.
app.post("/api/faculty/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email and password are required."
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters."
      });
    }

    const existingFaculty = await Faculty.findOne({
      email: email.toLowerCase()
    });

    if (existingFaculty) {
      return res.status(409).json({
        message: "Faculty email already registered."
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const faculty = await Faculty.create({
      name,
      email,
      password: hashedPassword
    });

    res.status(201).json({
      message: "Faculty registered successfully.",
      faculty: {
        id: faculty._id,
        name: faculty.name,
        email: faculty.email
      }
    });
  } catch (error) {
    res.status(500).json({
      message: "Registration failed.",
      error: error.message
    });
  }
});

// FACULTY LOGIN + JWT TOKEN
app.post("/api/faculty/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required."
      });
    }

    const faculty = await Faculty.findOne({
      email: email.toLowerCase()
    });

    if (!faculty) {
      return res.status(401).json({
        message: "Invalid email or password."
      });
    }

    const isMatch = await bcrypt.compare(password, faculty.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password."
      });
    }

    const token = jwt.sign(
      { id: faculty._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login successful.",
      token,
      faculty: {
        id: faculty._id,
        name: faculty.name,
        email: faculty.email
      }
    });
  } catch (error) {
    res.status(500).json({
      message: "Login failed.",
      error: error.message
    });
  }
});

// MARK ATTENDANCE (PROTECTED)
app.post("/api/attendance/mark", auth, async (req, res) => {
  try {
    const { status } = req.body;
    const attendanceStatus = status || "Present";

    if (!["Present", "Absent"].includes(attendanceStatus)) {
      return res.status(400).json({
        message: "Status must be Present or Absent."
      });
    }

    const dateKey = getDateKey();

    const attendance = await Attendance.findOneAndUpdate(
      { faculty: req.facultyId, dateKey },
      {
        faculty: req.facultyId,
        dateKey,
        status: attendanceStatus
      },
      { new: true, upsert: true, runValidators: true }
    ).populate("faculty", "name email");

    res.status(200).json({
      message: "Attendance marked successfully.",
      attendance
    });
  } catch (error) {
    res.status(500).json({
      message: "Could not mark attendance.",
      error: error.message
    });
  }
});

// GET TODAY'S ATTENDANCE (PROTECTED)
app.get("/api/attendance/today", auth, async (req, res) => {
  try {
    const today = getDateKey();

    const attendance = await Attendance.find({
      dateKey: today
    })
      .populate("faculty", "name email")
      .sort({ createdAt: -1 });

    res.json({
      date: today,
      total: attendance.length,
      attendance
    });
  } catch (error) {
    res.status(500).json({
      message: "Could not get today's attendance.",
      error: error.message
    });
  }
});

// DATE-BASED ATTENDANCE FILTER (PROTECTED)
// Example: GET /api/attendance?date=2026-12-08
app.get("/api/attendance", auth, async (req, res) => {
  try {
    const { date } = req.query;

    if (!date) {
      return res.status(400).json({
        message: "Please provide date in YYYY-MM-DD format."
      });
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !getDateKey(date)) {
      return res.status(400).json({
        message: "Invalid date. Use YYYY-MM-DD format."
      });
    }

    const attendance = await Attendance.find({
      dateKey: date
    })
      .populate("faculty", "name email")
      .sort({ createdAt: -1 });

    res.json({
      date,
      total: attendance.length,
      attendance
    });
  } catch (error) {
    res.status(500).json({
      message: "Could not filter attendance.",
      error: error.message
    });
  }
});

// Connect MongoDB, then start server.
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully");

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.log("MongoDB connection error:", error.message);
  });
