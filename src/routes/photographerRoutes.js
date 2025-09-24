const express = require("express");
const router = express.Router();
const Photographer = require("../models/Photographer"); // model inside src/models

// Add photographer
router.post("/", async (req, res) => {
  try {
    const photographer = new Photographer(req.body);
    await photographer.save();
    res.json(photographer);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all photographers
router.get("/", async (req, res) => {
  try {
    const photographers = await Photographer.find();
    res.json(photographers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
