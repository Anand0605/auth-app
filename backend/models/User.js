import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },

    // For normal login
    password: { type: String },

    // For Google login
    googleId: { type: String }, // Google user ID
    authType: { type: String, enum: ["local", "google"], default: "local" },

    // For reset password
    resetPasswordToken: String, // hashed token
    resetPasswordExpires: Date,
  },
  { timestamps: true }
);

// Pre-save hook: only hash password if modified & user is local
userSchema.pre("save", async function (next) {
  if (!this.isModified("password") || this.authType === "google") return next();

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password helper
userSchema.methods.comparePassword = async function (candidate) {
  if (!this.password) return false; // Google users ke liye
  return await bcrypt.compare(candidate, this.password);
};

const User = mongoose.model("User", userSchema);
export default User;
