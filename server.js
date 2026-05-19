import dotenv from "dotenv";
import express from "express";

import cors from "cors";

import connectDB from "./src/config/mongodb.js";
import connectCloudinary from "./src/config/cloudinary.js";

import songRouter from "./src/routes/songRoute.js";
import userRouter from "./src/routes/userRoutes.js";
import albumRouter from "./src/routes/albumRoutes.js";
import artistRouter from "./src/routes/artistRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

/* DATABASE CONNECTION */
connectDB();

/* CLOUDINARY CONNECTION */
connectCloudinary();

/* MIDDLEWARE */
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

/* ROUTES */
app.use("/api/user", userRouter);
app.use("/api/song", songRouter);
app.use("/api/artist", artistRouter);
app.use("/api/album", albumRouter);

app.get("/", (req, res) => {
  res.send("Spotify Backend Running");
});

/* SERVER */
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});