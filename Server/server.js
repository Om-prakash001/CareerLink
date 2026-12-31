import express from "express";
import "dotenv/config";

import cors from "cors";
import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import jobRoutes from "./routes/jobRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";
import superAdminRoutes from "./routes/superAdminRoutes.js";
import rateLimit from "express-rate-limit";

const app = express();

// middlewares
app.use(cors());
const apiLimiter = rateLimit({
  windowMs : 15 * 60 * 1000,
  limit: 300,
  message: { message: "Too many requests. Please try again later"}
})
app.use("/api",apiLimiter)
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// DB connect
connectDB();

// routes
app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/superadmin", superAdminRoutes);

// health check
app.get("/", (req, res) => {
  res.send("API Running 🚀");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>
  console.log(`🚀 Server running on port ${PORT}`)
);
