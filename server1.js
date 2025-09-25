// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");

// // Routes
// const photographerRoutes = require("./src/routes/photographerRoutes");
// const reviewRoutes = require("./src/routes/reviewRoutes"); // Make sure this file exists
// const cameraRoutes = require("./src/routes/cameraRoutes");
// const messageRoutes = require("./src/routes/messageRoutes");
// const authRoutes = require("./src/routes/auth");

// // Models
// const Camera = require("./src/models/camera");

// // Init app
// const app = express();

// // Middleware
// app.use(express.json());
// app.use(cors());

// // ✅ Routes
// app.use("/api/photographers", photographerRoutes); // photographer routes
// app.use("/api/photographers", reviewRoutes);       // review routes
// app.use("/api/cameras", cameraRoutes);
// app.use("/api/messages", messageRoutes);
// app.use("/api/auth", authRoutes);

// // ✅ MongoDB connection
// mongoose
//   .connect("mongodb://127.0.0.1:27017/camera_rent", {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
//   })
//   .then(() => console.log("✅ MongoDB connected"))
//   .catch((err) => console.error("❌ MongoDB connection error:", err));

// // ✅ Extra Camera Endpoints (optional)
// app.get("/api/cameras", async (req, res) => {
//   try {
//     const cameras = await Camera.find();
//     res.json(cameras);
//   } catch (err) {
//     res.status(500).json({ error: "Failed to fetch cameras" });
//   }
// });

// app.post("/api/cameras", async (req, res) => {
//   try {
//     const camera = new Camera(req.body);
//     await camera.save();
//     res.json({ message: "Camera added", camera });
//   } catch (err) {
//     res.status(500).json({ error: "Failed to add camera" });
//   }
// });

// app.put("/api/cameras/:id", async (req, res) => {
//   try {
//     const updated = await Camera.findByIdAndUpdate(req.params.id, req.body, {
//       new: true,
//     });
//     res.json(updated);
//   } catch (err) {
//     res.status(500).json({ error: "Failed to update camera" });
//   }
// });

// app.delete("/api/cameras/:id", async (req, res) => {
//   try {
//     await Camera.findByIdAndDelete(req.params.id);
//     res.json({ message: "Camera deleted" });
//   } catch (err) {
//     res.status(500).json({ error: "Failed to delete camera" });
//   }
// });

// // ✅ Start server
// const PORT = 5000;
// app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));




const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Routes
const photographerRoutes = require("./src/routes/photographerRoutes");
const reviewRoutes = require("./src/routes/reviewRoutes"); 
const cameraRoutes = require("./src/routes/cameraRoutes");
const messageRoutes = require("./src/routes/messageRoutes");
const authRoutes = require("./src/routes/auth");
const bookingRoutes = require("./src/routes/bookings"); // NEW

// Models
const Camera = require("./src/models/camera");

// Init app
const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// ✅ Routes
app.use("/api/photographers", photographerRoutes); 
app.use("/api/photographers", reviewRoutes);       
app.use("/api/cameras", cameraRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/bookings", bookingRoutes); // NEW

// ✅ MongoDB connection
mongoose
  .connect("mongodb://127.0.0.1:27017/camera_rent", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ✅ Extra Camera Endpoints (optional)
app.get("/api/cameras", async (req, res) => {
  try {
    const cameras = await Camera.find();
    res.json(cameras);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch cameras" });
  }
});

app.post("/api/cameras", async (req, res) => {
  try {
    const camera = new Camera(req.body);
    await camera.save();
    res.json({ message: "Camera added", camera });
  } catch (err) {
    res.status(500).json({ error: "Failed to add camera" });
  }
});

app.put("/api/cameras/:id", async (req, res) => {
  try {
    const updated = await Camera.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: "Failed to update camera" });
  }
});

app.delete("/api/cameras/:id", async (req, res) => {
  try {
    await Camera.findByIdAndDelete(req.params.id);
    res.json({ message: "Camera deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete camera" });
  }
});

// ✅ Start server
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
