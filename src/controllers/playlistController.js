import playerModel from "../models/playerModel.js";
import songModel from "../models/songModel.js";

// SET CURRENT SONG (PLAY SONG)
const playSong = async (req, res) => {
  try {
    const { userId, songId } = req.body;

    if (!userId || !songId) {
      return res.status(400).json({
        success: false,
        message: "userId and songId are required",
      });
    }

    const song = await songModel.findById(songId);

    if (!song) {
      return res.status(404).json({
        success: false,
        message: "Song not found",
      });
    }

    let player = await playerModel.findOne({ userId });

    // IF PLAYER DOES NOT EXIST CREATE ONE
    if (!player) {
      player = new playerModel({
        userId,
        currentSong: songId,
        history: [songId],
      });
    } else {
      player.currentSong = songId;

      // avoid duplicate consecutive history
      if (player.history[player.history.length - 1] !== songId) {
        player.history.push(songId);
      }
    }

    await player.save();

    res.status(200).json({
      success: true,
      message: "Song is now playing",
      currentSong: song,
      player,
    });
  } catch (error) {
    console.log("Play Song Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET CURRENT PLAYING SONG
const getCurrentSong = async (req, res) => {
  try {
    const { userId } = req.params;

    const player = await playerModel
      .findOne({ userId })
      .populate("currentSong");

    if (!player) {
      return res.status(404).json({
        success: false,
        message: "No active player found",
      });
    }

    res.status(200).json({
      success: true,
      currentSong: player.currentSong,
    });
  } catch (error) {
    console.log("Get Current Song Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET PLAY HISTORY
const getHistory = async (req, res) => {
  try {
    const { userId } = req.params;

    const player = await playerModel
      .findOne({ userId })
      .populate("history");

    if (!player) {
      return res.status(404).json({
        success: false,
        message: "No history found",
      });
    }

    res.status(200).json({
      success: true,
      history: player.history,
    });
  } catch (error) {
    console.log("Get History Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// CLEAR PLAYER STATE
const clearPlayer = async (req, res) => {
  try {
    const { userId } = req.body;

    const player = await playerModel.findOne({ userId });

    if (!player) {
      return res.status(404).json({
        success: false,
        message: "Player not found",
      });
    }

    player.currentSong = null;
    player.history = [];

    await player.save();

    res.status(200).json({
      success: true,
      message: "Player cleared successfully",
    });
  } catch (error) {
    console.log("Clear Player Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export {
  playSong,
  getCurrentSong,
  getHistory,
  clearPlayer,
};