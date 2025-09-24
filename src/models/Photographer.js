const mongoose = require("mongoose");

const photographerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  specialization: { type: String },
  portfolioUrl: { type: String },
}, { timestamps: true });

module.exports = mongoose.model("Photographer", photographerSchema);
