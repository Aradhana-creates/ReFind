const express = require("express");
const router = express.Router();

const { createFoundItem } = require("../controllers/foundItemController");

// POST /api/found
router.post("/", createFoundItem);

module.exports = router;