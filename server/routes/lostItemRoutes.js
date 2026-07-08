const express = require("express");
const router = express.Router();

const { createLostItem } = require("../controllers/lostItemController");

// POST /api/lost
router.post("/", createLostItem);

module.exports = router;