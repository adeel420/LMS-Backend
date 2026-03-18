require("dotenv").config();
const express = require("express");
const cors = require("cors");
const session = require("express-session");
const mongoose = require("mongoose");

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connected ✅"))
  .catch((err) => console.error("MongoDB connection error:", err));

const authRoutes = require("./routes/auth");
const adminRoutes = require("./routes/admin");
const learnerRoutes = require("./routes/learner");
const accessorRoutes = require("./routes/accessor");
const iqaRoutes = require("./routes/iqa");
const eqaRoutes = require("./routes/eqa");
const notificationRoutes = require("./routes/notifications");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.use(
  session({
    secret: process.env.SESSION_SECRET || "fallback-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false },
  })
);

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/learner", learnerRoutes);
app.use("/api/accessor", accessorRoutes);
app.use("/api/iqa", iqaRoutes);
app.use("/api/eqa", eqaRoutes);
app.use("/api/notifications", notificationRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("LMS Backend Running 🚀");
});

// Vercel export
module.exports = app;

// Local dev server
if (require.main === module) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`Server running on port ${PORT} 🚀`));
}