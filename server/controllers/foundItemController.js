const FoundItem = require("../models/foundItem");

// Create a new found item
const createFoundItem = async (req, res) => {
  try {
    const foundItem = new FoundItem(req.body);

    const savedItem = await foundItem.save();

    res.status(201).json({
      message: "Found item reported successfully!",
      data: savedItem,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error reporting found item",
      error: error.message,
    });
  }
};

module.exports = {
  createFoundItem,
};