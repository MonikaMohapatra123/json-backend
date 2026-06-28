const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const JsonData = require("./models/jsonData");
const jsonRoutes = require("./routes/jsonRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Root Route (Returns one document)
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

// JSON Routes
app.use("/json", jsonRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});