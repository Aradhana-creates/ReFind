const express = require("express");

const router = express.Router();

const {
  createClaim,
  getClaims,
} = require("../controllers/claimController");

// Create Claim
router.post("/", createClaim);

// Get All Claims
router.get("/", getClaims);

module.exports = router;