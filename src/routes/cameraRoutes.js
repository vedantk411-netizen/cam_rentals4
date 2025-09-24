const express = require("express");
const router = express.Router();
const Camera = require("../models/camera");

// Get all cameras
router.get("/", async (req, res) => {
  try {
    const cameras = await Camera.find();
    res.json(cameras);
  } catch (err) {
    res.status(500).json({ message: "Error fetching cameras", error: err.message });
  }
});

// Add new camera
router.post("/", async (req, res) => {
  try {
    const camera = new Camera(req.body);
    await camera.save();
    res.status(201).json({ message: "Camera added successfully", camera });
  } catch (err) {
    res.status(500).json({ message: "Error adding camera", error: err.message });
  }
});

// Update camera
router.put("/:id", async (req, res) => {
  try {
    const updated = await Camera.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Error updating camera", error: err.message });
  }
});

// Delete camera
router.delete("/:id", async (req, res) => {
  try {
    await Camera.findByIdAndDelete(req.params.id);
    res.json({ message: "Camera deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting camera", error: err.message });
  }
});

module.exports = router;
