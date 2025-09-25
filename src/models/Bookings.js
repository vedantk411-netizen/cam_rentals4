const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  cameraId: { type: mongoose.Schema.Types.ObjectId, ref: "Camera", required: true },
  customerName: { type: String, required: true },
  date: { type: Date, default: Date.now },
});

module.exports = mongoose.models.Booking || mongoose.model("Booking", bookingSchema);
