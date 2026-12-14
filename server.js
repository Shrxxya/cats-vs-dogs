
const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.static("public"));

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

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});

module.exports = app;
