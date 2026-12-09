import { Router } from "express";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import Track from "../models/Track.js";
import { protect, adminOnly } from "../middleware/auth.js";
const router = Router();
const dir = path.dirname(fileURLToPath(import.meta.url));
const storage = multer.diskStorage({
  destination: (_req, _file, cb) =>
    cb(null, path.resolve(dir, "../../uploads")),
  filename: (_req, file, cb) =>
    cb(
      null,
      `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(file.originalname).toLowerCase()}`,
    ),
});
const upload = multer({ storage, limits: { fileSize: 30 * 1024 * 1024 } });
router.get("/", async (req, res) =>
  res.json(
    await Track.find(req.query.genre ? { genre: req.query.genre } : {})
      .sort({ createdAt: -1 })
      .limit(100),
  ),
);
router.get("/search", async (req, res) => {
  const q = (req.query.q || "").trim();
  if (!q) return res.json([]);
  const fields = ["title", "artist", "album", "genre"];
  res.json(
    await Track.find({
      $or: fields.map((k) => ({ [k]: { $regex: q, $options: "i" } })),
    }).limit(50),
  );
});
router.get("/:id", async (req, res) => {
  const item = await Track.findById(req.params.id);
  if (!item) return res.status(404).json({ message: "Track not found" });
  res.json(item);
});
router.post(
  "/",
  protect,
  adminOnly,
  upload.fields([
    { name: "audio", maxCount: 1 },
    { name: "cover", maxCount: 1 },
  ]),
  async (req, res) => {
    const { title, artist, album, genre } = req.body;
    if (!title || !artist || !req.files?.audio?.[0])
      return res
        .status(400)
        .json({ message: "Title, artist and audio file are required" });
    const base = `${req.protocol}://${req.get("host")}`;
    const track = await Track.create({
      title,
      artist,
      album,
      genre,
      uploadedBy: req.user._id,
      audioUrl: `${base}/uploads/${req.files.audio[0].filename}`,
      coverUrl: req.files.cover?.[0]
        ? `${base}/uploads/${req.files.cover[0].filename}`
        : "",
    });
    res.status(201).json(track);
  },
);
export default router;
