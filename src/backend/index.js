const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors({
  origin: "http://localhost:3000", // React frontend URL
  methods: ["GET","POST","PUT","DELETE","OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use((req, res, next) => {
  console.log("👉 Incoming request:", req.method, req.url);
  next();
});

app.use(express.json());

// Routes
const userRoutes = require("./routes/users");
const studentRoutes = require("./routes/students");
const authRoutes = require("./auth");

app.use("/api/users", userRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/auth", authRoutes);

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
