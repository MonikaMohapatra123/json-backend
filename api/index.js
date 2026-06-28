const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const JsonData = require("../models/jsonData");
const jsonRoutes = require("../routes/jsonRoutes");

const app = express();

app.use(cors());
app.use(express.json());

let isConnected = false;

async function connectDB() {
  if (isConnected) return;

  await mongoose.connect(process.env.MONGO_URL);

  isConnected = true;

  console.log("MongoDB Connected");
}

app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Root Route
app.get("/", async (req, res) => {
  try {
    const data = await JsonData.findOne();

    if (!data) {
      return res.status(404).json({
        message: "No data found",
      });
    }

    res.json(data);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

// Routes
app.use("/json", jsonRoutes);

module.exports = app;