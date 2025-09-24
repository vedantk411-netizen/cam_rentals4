const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}));
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/camerarental", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => {
    console.log("MongoDB Connected Successfully");
})
.catch((err) => {
    console.error("MongoDB Connection Error:", err);
});

// Routes
const authRoutes = require('./src/routes/auth');
const cameraRoutes = require('./src/routes/cameraRoutes');
const reviewRoutes = require("./src/routes/reviewRoutes");

app.use('/api/auth', authRoutes);
app.use('/api/cameras', cameraRoutes);
app.use("/api/photographers", reviewRoutes);



// Test Route
app.get("/", (req, res) => {
    res.json({ message: "API is running..." });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Frontend URL: http://localhost:3000`);
    console.log(`Backend URL: http://localhost:${PORT}`);
});
