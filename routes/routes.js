require("dotenv").config(); // Load environment variables
const express = require("express");
const router = express.Router();
const path = require("path");

// 🚀 Serve Dashboard Page
router.get("/home",(req, res) => {
    res.sendFile(path.join(__dirname, "../public/index.html"));
});

module.exports = router;