const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Root
app.get("/", (req, res) => {
  res.send("Backend Working 🚀");
});

// MongoDB
let isConnected = false;

async function connectDB() {
  if (isConnected) return;

  await mongoose.connect(process.env.MONGO_URL);

  isConnected = true;

  console.log("MongoDB Connected");
}

app.use(async (req, res, next) => {
  await connectDB();
  next();
});

// Routes
const jsonRoutes = require("../routes/jsonRoutes");

app.use("/json", jsonRoutes);

module.exports = app;