import express from "express";
import upload from "../middleware/multer.js";
import {
  addArtist,
  listArtist,
  getArtist,
  updateArtist,
  deleteArtist,
} from "../controllers/artistController.js";

const artistRouter = express.Router();

// CREATE ARTIST
artistRouter.post(
  "/create-artist",
  upload.single("image"),
  addArtist
);

// GET ALL ARTISTS
artistRouter.get("/all-artists", listArtist);

// GET SINGLE ARTIST
artistRouter.get("/artist-details/:id", getArtist);

// UPDATE ARTIST
artistRouter.put(
  "/update-artist/:id",
  upload.single("image"),
  updateArtist
);

// DELETE ARTIST
artistRouter.delete("/remove-artist/:id", deleteArtist);

export default artistRouter;