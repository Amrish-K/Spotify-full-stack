import mongoose from "mongoose";

const playlistSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },

    songs: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "song",
      },
    ],

    image: { type: String, required: true },
  },
  { timestamps: true }
);

const playlistModel =
  mongoose.models.playlist ||
  mongoose.model("playlist", playlistSchema);

export default playlistModel;