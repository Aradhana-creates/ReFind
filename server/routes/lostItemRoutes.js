const express = require("express");
const router = express.Router();

const {
  createLostItem,
  getLostItems,
} = require("../controllers/lostItemController");

// POST /api/lost
router.post("/", createLostItem);

// GET /api/lost
router.get("/", getLostItems);

module.exports = router;