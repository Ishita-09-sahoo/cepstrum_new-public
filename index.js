require('dotenv').config();
const express = require("express");

const server = express();
const appRouter = require("./app"); // this is the sub-app from app.js

const connectToDB=require('./config/db')
connectToDB()

server.use("/api", appRouter);
const port = process.env.PORT || 3000;
server.listen(port, () => {
  console.log(`Cepstrum API Backend is running on port ${port}`);
});
