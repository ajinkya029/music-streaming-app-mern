import "dotenv/config";
import "express-async-errors";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";
import auth from "./routes/auth.js";
import tracks from "./routes/tracks.js";
import playlists from "./routes/playlists.js";
import users from "./routes/users.js";
import { seedDemoTracks } from "./seed.js";

const app = express();
const dir = path.dirname(fileURLToPath(import.meta.url));
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "2mb" }));
app.use(morgan("dev"));
app.use("/uploads", express.static(path.resolve(dir, "../uploads")));
app.get("/api/health", (_req, res) => res.json({ status: "ok", app: "Wave" }));
app.use("/api/auth", auth);
app.use("/api/tracks", tracks);
app.use("/api/playlists", playlists);
app.use("/api/users", users);
app.use((err, _req, res, _next) => {
  console.error(err);
  res
    .status(err.status || 500)
    .json({ message: err.message || "Server error" });
});
const port = process.env.PORT || 5000;
try {
  await mongoose.connect(
    process.env.MONGO_URI || "mongodb://127.0.0.1:27017/wave_music",
  );
  console.log("MongoDB connected");
  await seedDemoTracks();
  app.listen(port, () => console.log(`API listening on ${port}`));
} catch (e) {
  console.error("MongoDB connection failed:", e.message);
  process.exit(1);
}
