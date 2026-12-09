import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { protect } from "../middleware/auth.js";
const router = Router();
const token = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET || "dev_secret", { expiresIn: "7d" });
const publicUser = (u) => ({
  id: u._id,
  name: u.name,
  email: u.email,
  role: u.role,
});
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password || password.length < 8)
    return res
      .status(400)
      .json({
        message: "Name, email and password (8+ characters) are required",
      });
  if (await User.findOne({ email }))
    return res.status(409).json({ message: "Email already registered" });
  const role =
    email.toLowerCase() === process.env.ADMIN_EMAIL?.toLowerCase()
      ? "admin"
      : "user";
  const user = await User.create({
    name,
    email,
    password: await bcrypt.hash(password, 12),
    role,
  });
  res.status(201).json({ token: token(user._id), user: publicUser(user) });
});
router.post("/login", async (req, res) => {
  const user = await User.findOne({ email: req.body.email?.toLowerCase() });
  if (!user || !(await bcrypt.compare(req.body.password || "", user.password)))
    return res.status(401).json({ message: "Incorrect email or password" });
  res.json({ token: token(user._id), user: publicUser(user) });
});
router.get("/me", protect, (req, res) =>
  res.json({ user: publicUser(req.user) }),
);
export default router;
