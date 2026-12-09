import { Router } from "express";
import Playlist from "../models/Playlist.js";
import Track from "../models/Track.js";
import { protect } from "../middleware/auth.js";
const router = Router();
router.use(protect);
router.get("/", async (req, res) =>
  res.json(
    await Playlist.find({ owner: req.user._id })
      .populate("tracks")
      .sort({ updatedAt: -1 }),
  ),
);
router.post("/", async (req, res) => {
  if (!req.body.name?.trim())
    return res.status(400).json({ message: "Playlist name is required" });
  const p = await Playlist.create({
    name: req.body.name.trim(),
    description: req.body.description || "",
    owner: req.user._id,
  });
  res.status(201).json(await p.populate("tracks"));
});
router.get("/:id", async (req, res) => {
  const p = await Playlist.findOne({
    _id: req.params.id,
    owner: req.user._id,
  }).populate("tracks");
  if (!p) return res.status(404).json({ message: "Playlist not found" });
  res.json(p);
});
router.post("/:id/tracks", async (req, res) => {
  const [p, exists] = await Promise.all([
    Playlist.findOne({ _id: req.params.id, owner: req.user._id }),
    Track.exists({ _id: req.body.trackId }),
  ]);
  if (!p) return res.status(404).json({ message: "Playlist not found" });
  if (!exists) return res.status(404).json({ message: "Track not found" });
  if (!p.tracks.some((x) => x.toString() === req.body.trackId))
    p.tracks.push(req.body.trackId);
  await p.save();
  res.json(await p.populate("tracks"));
});
router.delete("/:id/tracks/:trackId", async (req, res) => {
  const p = await Playlist.findOne({ _id: req.params.id, owner: req.user._id });
  if (!p) return res.status(404).json({ message: "Playlist not found" });
  p.tracks = p.tracks.filter((x) => x.toString() !== req.params.trackId);
  await p.save();
  res.json(await p.populate("tracks"));
});
export default router;
