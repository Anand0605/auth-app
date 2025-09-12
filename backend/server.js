import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import passport from "passport";
import session from "express-session";

import authRoutes from "./routes/authRoutes.js";
// import googleAuthRoutes from "./routes/googleAuth.js"; // <-- add this
import "./config/passport.js"; // <-- ensure passport config is loaded

dotenv.config();
connectDB();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Required for passport sessions (even if JWT is used)
app.use(
  session({
    secret: "keyboard cat",
    resave: false,
    saveUninitialized: true,
  })
);
app.use(passport.initialize());
app.use(passport.session());

// Routes
app.use("/api/auth", authRoutes);
// app.use("/api/auth", googleAuthRoutes);

// Health check
app.get("/", (req, res) => {
  res.send("🚀 Backend is running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
