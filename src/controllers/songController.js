import { v2 as cloudinary } from "cloudinary";
import songModel from "../models/songModel.js";

const addSong = async (req, res) => {
  try {
    const { name, desc, album, duration } = req.body;

    // CHECK FILES
    if (!req.files || !req.files.audio || !req.files.image) {
      return res.status(400).json({
        success: false,
        message: "Audio and Image are required",
      });
    }

    // GET FILES
    const audioFile = req.files.audio[0];
    const imageFile = req.files.image[0];

    // UPLOAD AUDIO TO CLOUDINARY
    const audioUpload = await cloudinary.uploader.upload(audioFile.path, {
      resource_type: "video",
    });

    // UPLOAD IMAGE TO CLOUDINARY
    const imageUpload = await cloudinary.uploader.upload(imageFile.path, {
      resource_type: "image",
    });

    // CREATE SONG
    const newSong = new songModel({
      name,
      desc,
      album,
      image: imageUpload.secure_url,
      file: audioUpload.secure_url,
      duration: duration || "0:00",
    });

    // SAVE TO DATABASE
    await newSong.save();

    res.status(200).json({
      success: true,
      message: "Song Uploaded Successfully",
      song: newSong,
    });
  } catch (error) {
    console.log("Add Song Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const listSong = async (req, res) => {
  try {
    const songs = await songModel.find();

    res.status(200).json({
      success: true,
      songs,
    });
  } catch (error) {
    console.log("List Song Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export { addSong, listSong };