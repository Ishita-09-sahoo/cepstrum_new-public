const express = require("express");
const path = require("path");
const cors = require("cors");
const morgan = require("morgan");

const app = express();

// CORS configuration
const corsOptions = {
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.use(morgan("dev"));

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use("/auth", require("./routers/authRoutes"));
app.use("/users", require("./routers/userRoutes"));
app.use('/team',require('./routers/teamRoutes'));
app.use('/library',require('./routers/libraryRoutes'));
app.use("/test", require("./routers/test.route"));

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ 
    success: true,
    message: "Server is healthy",
    timestamp: new Date().toISOString()
  });
});

// Serve static files in production
if (process.env.NODE_ENV === "production") {
  const clientPath = path.join(__dirname, "client/build");
  app.use(express.static(clientPath));
  app.get("*", (req, res) => {
    if (req.path.startsWith("/api/")) return res.status(404).end();
    res.sendFile(path.join(clientPath, "index.html"));
  });
}

module.exports = app;
