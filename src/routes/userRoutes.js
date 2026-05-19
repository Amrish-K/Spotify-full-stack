import express from "express";
import upload from "../middleware/multer.js";
import { addUser, listUser } from "../controllers/userController.js";

const userRouter = express.Router();

// CREATE USER
userRouter.post(
  "/create-user",
  upload.single("image"),
  addUser
);

// GET ALL USERS
userRouter.get(
  "/all-users",
  listUser
);

export default userRouter;