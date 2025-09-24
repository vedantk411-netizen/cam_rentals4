const express = require("express");
const router = express.Router();
const Review = require("../models/Review");

// POST a review
router.post("/:id/reviews", async (req, res) => {
  const { userName, comment, rating } = req.body;
  const photographerId = req.params.id;

  try {
    const review = await Review.create({ photographerId, userName, comment, rating });
    res.json(review);
  } catch (err) {
    res.status(500).json({ error: "Failed to add review" });
  }
});

// GET all reviews for a photographer
router.get("/:id/reviews", async (req, res) => {
  const photographerId = req.params.id;
  try {
    const reviews = await Review.find({ photographerId }).sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch reviews" });
  }
});

module.exports = router;
