const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    success: true,
    message: "AssetChain backend is running",
    service: "Node.js + Express",
  });
});

module.exports = router;