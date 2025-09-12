// import express from "express";
// import passport from "passport";

// const router = express.Router();

// // Route to start Google login
// router.get(
//   "/google",
//   passport.authenticate("google", { scope: ["profile", "email"] })
// );

// // Callback after Google login
// router.get(
//   "/google/callback",
//   passport.authenticate("google", { failureRedirect: "/register" }),
//   (req, res) => {
//     // Send JWT or redirect with token
//     const token = req.user.token;

//     // ✅ Redirect to frontend Register page to capture JWT
//     res.redirect(`http://localhost:3000/dashboard?token=${token}`);
//   }
// );

// export default router;
