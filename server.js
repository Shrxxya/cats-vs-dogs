const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.static("public"));

app.get("/health", (req, res) => {
  res.status(200).send("Application is healthy");
});

app.get("/config", (req, res) => {
  res.json({
    message: process.env.APP_MESSAGE || "Welcome to Cats vs Dogs"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});