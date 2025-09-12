import express from "express";
import {
  register,
  login,
  forgotPassword,
  resetPassword,
  getMe,
  googleCallback,
} from "../controllers/authController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import passport from "passport";

const router = express.Router();

// ===================
// Public Routes
// ===================
router.post("/register", register);
router.post("/login", login);

// Forgot/Reset Password
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);

// ===================
// Google OAuth Routes
// ===================
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

router.get(
  "/google/callback",
  passport.authenticate("google", { failureRedirect: "/register" }),
  googleCallback
);

// ===================
// Protected Route
// ===================
router.get("/me", authMiddleware, getMe);

export default router;
