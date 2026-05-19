import { v2 as cloudinary } from "cloudinary";
import albumModel from "../models/albumModel.js";

// ADD ALBUM
const addAlbum = async (req, res) => {
  try {
    const { name, desc, bgColor } = req.body;

    // CHECK REQUIRED FIELDS
    if (!name || !desc || !bgColor) {
      return res.status(400).json({
        success: false,
        message: "Name, description and bgColor are required",
      });
    }

    // CHECK IMAGE
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Album image is required",
      });
    }

    // UPLOAD IMAGE TO CLOUDINARY
    const imageUpload = await cloudinary.uploader.upload(req.file.path, {
      resource_type: "image",
    });

    // CREATE ALBUM
    const newAlbum = new albumModel({
      name,
      desc,
      bgColor,
      image: imageUpload.secure_url,
    });

    await newAlbum.save();

    res.status(200).json({
      success: true,
      message: "Album created successfully",
      album: newAlbum,
    });
  } catch (error) {
    console.log("Add Album Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// LIST ALL ALBUMS
const listAlbum = async (req, res) => {
  try {
    const albums = await albumModel.find();

    res.status(200).json({
      success: true,
      albums,
    });
  } catch (error) {
    console.log("List Album Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET SINGLE ALBUM
const getAlbum = async (req, res) => {
  try {
    const { id } = req.params;

    const album = await albumModel.findById(id);

    if (!album) {
      return res.status(404).json({
        success: false,
        message: "Album not found",
      });
    }

    res.status(200).json({
      success: true,
      album,
    });
  } catch (error) {
    console.log("Get Album Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE ALBUM
const updateAlbum = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, desc, bgColor } = req.body;

    const album = await albumModel.findById(id);

    if (!album) {
      return res.status(404).json({
        success: false,
        message: "Album not found",
      });
    }

    let updatedData = {
      name: name || album.name,
      desc: desc || album.desc,
      bgColor: bgColor || album.bgColor,
    };

    // IF NEW IMAGE UPLOADED
    if (req.file) {
      const imageUpload = await cloudinary.uploader.upload(req.file.path, {
        resource_type: "image",
      });

      updatedData.image = imageUpload.secure_url;
    }

    const updatedAlbum = await albumModel.findByIdAndUpdate(
      id,
      updatedData,
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Album updated successfully",
      album: updatedAlbum,
    });
  } catch (error) {
    console.log("Update Album Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE ALBUM
const deleteAlbum = async (req, res) => {
  try {
    const { id } = req.params;

    const album = await albumModel.findById(id);

    if (!album) {
      return res.status(404).json({
        success: false,
        message: "Album not found",
      });
    }

    await albumModel.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Album deleted successfully",
    });
  } catch (error) {
    console.log("Delete Album Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export {
  addAlbum,
  listAlbum,
  getAlbum,
  updateAlbum,
  deleteAlbum,
};