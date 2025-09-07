import express from "express";
import { register, login } from "../controllers/authController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Public
router.post("/register", register);
router.post("/login", login);

// Protected example
router.get("/me", authMiddleware, (req, res) => {
  res.json({ message: "Welcome to your profile", user: req.user });
});

export default router;
