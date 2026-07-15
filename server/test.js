const express = require("express");

const app = express();

app.get("/test", (req, res) => {
  res.json({
    success: true,
    message: "Test Route Working",
  });
});

app.listen(5001, () => {
  console.log("Test server running on 5001");
});