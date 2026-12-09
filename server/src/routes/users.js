import { Router } from "express";
import User from "../models/User.js";
import Track from "../models/Track.js";
import { protect } from "../middleware/auth.js";
const router = Router();
router.use(protect);
router.get("/me/likes", async (req, res) =>
  res.json(
    (await User.findById(req.user._id).populate("likedTracks")).likedTracks,
  ),
);
router.post("/me/likes/:trackId", async (req, res) => {
  if (!(await Track.exists({ _id: req.params.trackId })))
    return res.status(404).json({ message: "Track not found" });
  await User.findByIdAndUpdate(req.user._id, {
    $addToSet: { likedTracks: req.params.trackId },
  });
  res.json({ liked: true });
});
router.delete("/me/likes/:trackId", async (req, res) => {
  await User.findByIdAndUpdate(req.user._id, {
    $pull: { likedTracks: req.params.trackId },
  });
  res.json({ liked: false });
});
export default router;
