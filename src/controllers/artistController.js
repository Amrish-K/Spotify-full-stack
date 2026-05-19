import artistModel from "../models/artistModel.js";
import cloudinary from "cloudinary";

// ADD ARTIST
const addArtist = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Artist name is required",
      });
    }

    // CHECK IMAGE
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Artist image is required",
      });
    }

    // UPLOAD IMAGE TO CLOUDINARY
    const imageUpload = await cloudinary.uploader.upload(req.file.path, {
      resource_type: "image",
    });

    // CREATE ARTIST
    const newArtist = new artistModel({
      name,
      image: imageUpload.secure_url,
    });

    await newArtist.save();

    res.status(200).json({
      success: true,
      message: "Artist added successfully",
      artist: newArtist,
    });
  } catch (error) {
    console.log("Add Artist Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// LIST ALL ARTISTS
const listArtist = async (req, res) => {
  try {
    const artists = await artistModel.find();

    res.status(200).json({
      success: true,
      artists,
    });
  } catch (error) {
    console.log("List Artist Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET SINGLE ARTIST
const getArtist = async (req, res) => {
  try {
    const { id } = req.params;

    const artist = await artistModel.findById(id);

    if (!artist) {
      return res.status(404).json({
        success: false,
        message: "Artist not found",
      });
    }

    res.status(200).json({
      success: true,
      artist,
    });
  } catch (error) {
    console.log("Get Artist Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE ARTIST
const updateArtist = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const artist = await artistModel.findById(id);

    if (!artist) {
      return res.status(404).json({
        success: false,
        message: "Artist not found",
      });
    }

    let updatedData = { name: name || artist.name };

    // IF NEW IMAGE UPLOADED
    if (req.file) {
      const imageUpload = await cloudinary.uploader.upload(req.file.path, {
        resource_type: "image",
      });

      updatedData.image = imageUpload.secure_url;
    }

    const updatedArtist = await artistModel.findByIdAndUpdate(
      id,
      updatedData,
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Artist updated successfully",
      artist: updatedArtist,
    });
  } catch (error) {
    console.log("Update Artist Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE ARTIST
const deleteArtist = async (req, res) => {
  try {
    const { id } = req.params;

    const artist = await artistModel.findById(id);

    if (!artist) {
      return res.status(404).json({
        success: false,
        message: "Artist not found",
      });
    }

    await artistModel.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Artist deleted successfully",
    });
  } catch (error) {
    console.log("Delete Artist Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export {
  addArtist,
  listArtist,
  getArtist,
  updateArtist,
  deleteArtist,
};