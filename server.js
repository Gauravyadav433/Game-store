require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Game = require("./models/game");

const app = express();
const PORT = process.env.PORT || 5000;


app.use(cors());
app.use(express.json());


mongoose
  .connect(process.env.MONGO_URI, {
    family: 4
  })
  .then(() => {
    console.log("MongoDB Connected Successfully");
  })
  .catch((err) => {
    console.log("MongoDB Failed:", err.message);
  });


app.get("/api/games", async (req, res) => {
  try {
    const games = await Game.find();

    res.json(games);
  } catch (err) {
    console.error("GET error:", err.message);

    res.status(500).json({
      message: "Failed to fetch games"
    });
  }
});


app.post("/api/games", async (req, res) => {
  try {
    const game = new Game(req.body);

    const savedGame = await game.save();

    res.status(201).json(savedGame);
  } catch (err) {
    console.error("POST error:", err.message);

    res.status(500).json({
      message: "Failed to add game"
    });
  }
});


app.put("/api/games/:id", async (req, res) => {
  try {
    const updatedGame = await Game.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedGame) {
      return res.status(404).json({
        message: "Game not found"
      });
    }

    res.json(updatedGame);
  } catch (err) {
    console.error("UPDATE error:", err.message);

    res.status(500).json({
      message: "Failed to update game"
    });
  }
});


app.delete("/api/games/:id", async (req, res) => {
  try {
    const deletedGame = await Game.findByIdAndDelete(req.params.id);

    if (!deletedGame) {
      return res.status(404).json({
        message: "Game not found"
      });
    }

    res.json({
      message: "Game deleted successfully"
    });
  } catch (err) {
    console.error("DELETE error:", err.message);

    res.status(500).json({
      message: "Failed to delete game"
    });
  }
});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});