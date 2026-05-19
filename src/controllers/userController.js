import { v2 as cloudinary } from "cloudinary";
import userModel from "../models/userModel.js";

const addUser = async (req, res) => {
  try {
    const { name } = req.body;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "User image is required",
      });
    }

    const imageUpload = await cloudinary.uploader.upload(req.file.path, {
      resource_type: "image",
    });

    const newUser = new userModel({
      name,
      image: imageUpload.secure_url,
      likedSongs: [],
      playlists: [],
    });

    await newUser.save();

    res.status(200).json({
      success: true,
      message: "User Added Successfully",
      user: newUser,
    });
  } catch (error) {
    console.log("Add User Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const listUser = async (req, res) => {
  try {
    const users = await userModel.find();

    res.status(200).json({
      success: true,
      users,
    });
  } catch (error) {
    console.log("List User Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export { addUser, listUser };