const createLostItem = async (req, res) => {
  res.status(200).json({
    message: "Route is working!",
    body: req.body,
  });
};

module.exports = {
  createLostItem,
};