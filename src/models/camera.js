// const mongoose = require('mongoose');

// const cameraSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   brand: String,
//   price: Number,
//   quantity: Number,
//   description: String,
//   status: String,
// });

// module.exports = mongoose.models.Camera || mongoose.model("Camera", cameraSchema);


const mongoose = require('mongoose');

const cameraSchema = new mongoose.Schema({
  name: { type: String, required: true },
  brand: String,
  price: Number,
  quantity: Number,
  description: String,
  status: { type: String, default: "Available" },
  image: String,
});

module.exports = mongoose.models.Camera || mongoose.model("Camera", cameraSchema);
