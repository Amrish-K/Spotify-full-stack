import express from "express";
import upload from "../middleware/multer.js";
import {
  addAlbum,
  listAlbum,
  getAlbum,
  updateAlbum,
  deleteAlbum,
} from "../controllers/albumController.js";

const albumRouter = express.Router();

// CREATE ALBUM
albumRouter.post(
  "/create-album",
  upload.single("image"),
  addAlbum
);

// GET ALL ALBUMS
albumRouter.get("/all-albums", listAlbum);

// GET SINGLE ALBUM
albumRouter.get("/album-details/:id", getAlbum);

// UPDATE ALBUM
albumRouter.put(
  "/update-album/:id",
  upload.single("image"),
  updateAlbum
);

// DELETE ALBUM
albumRouter.delete("/remove-album/:id", deleteAlbum);

export default albumRouter;