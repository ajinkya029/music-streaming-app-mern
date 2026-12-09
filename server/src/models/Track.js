import mongoose from "mongoose";
const schema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    artist: { type: String, required: true, trim: true },
    album: { type: String, default: "Singles" },
    genre: { type: String, default: "Other" },
    duration: { type: Number, default: 0 },
    audioUrl: { type: String, required: true },
    coverUrl: { type: String, default: "" },
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);
export default mongoose.model("Track", schema);
