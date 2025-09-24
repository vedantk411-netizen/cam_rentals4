// src/routes/messageRoutes.js
const express = require("express");
const router = express.Router();
const Message = require("../models/message");

// POST - Save a new message
router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body;
    const newMessage = new Message({ name, email, message });
    await newMessage.save();
    res.status(201).json({ success: true, msg: "Message saved successfully!" });
  } catch (error) {
    res.status(500).json({ success: false, msg: "Error saving message", error });
  }
});

// GET - Fetch all messages (for admin dashboard later)
router.get("/", async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ msg: "Error fetching messages", error });
  }
});

module.exports = router;
