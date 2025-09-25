const express = require("express");
const router = express.Router();
const Booking = require("../models/Bookings");
const Camera = require("../models/camera");

// Create a new booking
router.post("/", async (req, res) => {
  try {
    const { cameraId, customerName } = req.body;

    const camera = await Camera.findById(cameraId);
    if (!camera) return res.status(404).json({ message: "Camera not found" });
    if (camera.quantity <= 0) return res.status(400).json({ message: "Camera unavailable" });

    // Create booking
    const booking = await Booking.create({ cameraId, customerName });

    // Update camera quantity and status
    camera.quantity -= 1;
    camera.status = camera.quantity === 0 ? "Unavailable" : "Available";
    await camera.save();

    res.status(201).json({ message: "Booking successful", booking });
  } catch (err) {
    res.status(500).json({ message: "Booking failed", error: err.message });
  }
});

// Get all bookings
router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find().populate("cameraId");
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
});

module.exports = router;
