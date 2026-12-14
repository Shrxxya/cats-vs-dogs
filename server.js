
const express = require("express");
const mongoose = require("mongoose");

const app = express();

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/catsdb";

app.use(express.json());
app.use(express.static("public"));

// MongoDB connection
mongoose.connect(MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully");
    })
    .catch((err) => {
        console.error("MongoDB connection failed:", err.message);
        process.exit(1);
    });

// Health check for Kubernetes
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "healthy",
        application: "Cats vs Dogs"
    });
});

// Application configuration
app.get("/config", (req, res) => {
    res.json({
        message: process.env.APP_MESSAGE || "Welcome to Cats vs Dogs"
    });
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});

module.exports = app;
