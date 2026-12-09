import mongoose from "mongoose";
const schema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    tracks: [{ type: mongoose.Schema.Types.ObjectId, ref: "Track" }],
    isPublic: { type: Boolean, default: true },
  },
  { timestamps: true },
);
export default mongoose.model("Playlist", schema);
