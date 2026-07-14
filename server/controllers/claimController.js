const Claim = require("../models/Claim");

// Create New Claim
exports.createClaim = async (req, res) => {
  try {
    const claim = await Claim.create(req.body);

    res.status(201).json({
      success: true,
      message: "Claim submitted successfully",
      data: claim,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Claims
exports.getClaims = async (req, res) => {
  try {
    const claims = await Claim.find()
      .populate("lostItemId")
      .populate("foundItemId");

    res.status(200).json({
      success: true,
      count: claims.length,
      data: claims,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};