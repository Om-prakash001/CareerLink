import express from "express";
import {
  register,
  login,
  forgotPassword,
  resetPassword,
  getMe,
} from "../controllers/authController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

import rateLimit from "express-rate-limit";

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  message: { message: "Too many attempts. Try again after 15 mintues."}
})

const router = express.Router();

// =========================
// AUTH ROUTES
// =========================
router.post("/register", register);
router.post("/login", authLimiter,login);

router.post("/forgot-password",authLimiter, forgotPassword);
router.post("/reset-password/:token",authLimiter, resetPassword);


// PROTECTED ROUTES

router.get("/me", authMiddleware, getMe);


// OPTIONAL (RECOMMENDED)

router.post("/logout", (req, res) => {
  return res.json({ message: "Logged out successfully" });
});

export default router;

