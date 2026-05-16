// controllers/test.controller.js
exports.getTestMessage = (req, res) => {
    res.json({
      success: true,
      message: "This is a dummy test controller response",
      timestamp: new Date().toISOString()
    });
  };
  