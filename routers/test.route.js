// routers/test.route.js
const express = require("express");
const router = express.Router();
const loggerMiddleware = require("../middlewares/test.middleware");
const { getTestMessage } = require("../controllers/test.controller");

// Apply middleware only to this route
router.get("/", loggerMiddleware, getTestMessage);

module.exports = router;
