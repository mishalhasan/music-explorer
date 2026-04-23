const express = require("express");
const router = express.Router();
const Favorite = require("../models/Favorite");

//POST to favorites
router.post("/", async (req, res) => {
  try {
    const {
      trackId,
      trackName,
      artistName,
      albumName,
      imageUrl,
      previewUrl = null,
    } = req.body;

    if (!trackId || !trackName || !artistName || !albumName || !imageUrl) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const track = await Favorite.findOne({
      where: { trackId },
    });

    if (track) return res.status(400).json({ error: "Track already exists" });

    const fav = await Favorite.create({
      trackId,
      trackName,
      artistName,
      albumName,
      previewUrl,
      imageUrl,
    });
    console.log(fav);

    res.status(201).json({
      message: "Successfully added new favorite.",
      ...fav.toJSON(),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//GET all
router.get("/", async (req, res) => {
  try {
    const favorites = await Favorite.findAll({
      order: [["addedAt", "DESC"]],
    });

    res.status(200).json({
      count: favorites.length,
      favorites: favorites,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET by id
router.get("/:id", async (req, res) => {
  try {
    const idDB = req.params.id;
    const favorite = await Favorite.findByPk(idDB);

    if (!favorite) {
      return res.status(404).json({ error: "Favorite not found" });
    }

    res.status(200).json(favorite);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    const idDB = req.params.id;
    const favorite = await Favorite.findByPk(idDB);

    if (!favorite) {
      return res.status(404).json({ error: "Favorite not found" });
    }

    await favorite.destroy();
    res.status(200).json({
      message: "Successfully deleted",
      favorite: favorite,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
module.exports = router;
