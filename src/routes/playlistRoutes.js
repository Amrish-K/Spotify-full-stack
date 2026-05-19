import express from "express";
import {
  playSong,
  getCurrentSong,
  getHistory,
  clearPlayer,
} from "../controllers/playerController.js";

const playerRouter = express.Router();

// PLAY SONG
playerRouter.post("/start-song", playSong);

// GET CURRENT PLAYING SONG
playerRouter.get("/current-track/:userId", getCurrentSong);

// GET PLAY HISTORY
playerRouter.get("/recent-tracks/:userId", getHistory);

// CLEAR PLAYER
playerRouter.post("/reset-player", clearPlayer);

export default playerRouter;