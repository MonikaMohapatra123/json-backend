const express = require("express");
const router = express.Router();
const JsonData = require("../models/jsonData");

// GET ALL
router.get("/", async (req, res) => {
  try {
    const data = await JsonData.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

// GET BY ID
router.get("/:id", async (req, res) => {
  try {
    const data = await JsonData.findById(req.params.id);

    if (!data) {
      return res.status(404).json({
        message: "Data not found",
      });
    }

    res.json(data);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

// POST
router.post("/", async (req, res) => {
  try {
    const newData = new JsonData(req.body);

    const saved = await newData.save();

    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await JsonData.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        message: "Data not found",
      });
    }

    res.json({
      message: "Deleted Successfully",
      deleted,
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

module.exports = router;