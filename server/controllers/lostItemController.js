const LostItem = require("../models/lostItem");

const createLostItem = async (req, res) => {
  try {
    const lostItem = await LostItem.create(req.body);

    res.status(201).json({
      success: true,
      message: "Lost item created successfully!",
      data: lostItem,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createLostItem,
};