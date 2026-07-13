const express = require("express");
const router = express.Router();

const {
  createFoundItem,
  getFoundItems,
} = require("../controllers/foundItemController");

// POST - Report a found item
router.post("/", createFoundItem);

// GET - View all found items
router.get("/", getFoundItems);

module.exports = router;