// middlewares/logger.js
function loggerMiddleware(req, res, next) {
    console.log("Middleware reached! Path:", req.path);
    next();
  }
  
  module.exports = loggerMiddleware;
  