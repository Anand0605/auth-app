import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
// import crypto from "crypto";
import User from "../models/User.js";
import { sendEmail } from "../utils/email.js"; // Email utility

// =====================
// Helper: Generate JWT
// =====================
const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );
};

// =====================
// Register (Local)
// =====================
export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const user = new User({
      name,
      email,
      password, // hashing handled by User model pre-save
      authType: "local",
    });
    await user.save();

    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err.message });
  }
};

// =====================
// Login (Local)
// =====================
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email, authType: "local" });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = generateToken(user);

    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err.message });
  }
};

// =====================
// Google OAuth Callback
// =====================
export const googleCallback = async (req, res) => {
  try {
    const user = req.user; // Passport se mila
    const token = generateToken(user);

    // Redirect frontend ke dashboard ke saath JWT
    res.redirect(`http://localhost:3000/dashboard?token=${token}`);
  } catch (err) {
    res.status(500).json({ message: "Google Login failed", error: err.message });
  }
};

// =====================
// Forgot Password
// =====================
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user)
      return res.status(404).json({ message: "User not found with this email" });

    // Generate reset token
    const resetToken = crypto.randomBytes(20).toString("hex");

    // Hash token & save in DB
    user.resetPasswordToken = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");
    user.resetPasswordExpires = Date.now() + 2 * 60 * 60 * 1000; // 2 hours

    await user.save();

    // Reset link (Frontend route)
    const resetUrl = `http://localhost:3000/reset-password/${resetToken}`;

    // Send email
    const message = `<p>Hello ${user.name},</p>
                     <p>You requested a password reset. Click the link below to reset your password:</p>
                     <a href="${resetUrl}">Reset Password</a>
                     <p>If you did not request this, ignore this email.</p>`;

    await sendEmail(user.email, "Password Reset Request", message);

    res.json({ message: "Password reset link sent to email" });
  // } catch (err) {
  //   res.status(500).json({ message: "Server Error", error: err.message });
  // }
};

// =====================
// Reset Password
// =====================
export const resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    // Hash token to compare
    const hashedToken = crypto
      .createHash("sha256")
      .update(token)
      .digest("hex");

    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: Date.now() },
    });

    if (!user)
      return res.status(400).json({ message: "Invalid or expired token" });

    // Update password
    user.password = password; // pre-save will hash
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    res.json({ message: "Password reset successful, please login" });
  // } catch (err) {
  //   res.status(500).json({ message: "Server Error", error: err.message });
  }
};

// =====================
// Get Current User
// =====================
export const getMe = async (req, res) => {
  try {
    res.json({ user: req.user });
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err.message });
  }
};
