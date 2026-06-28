const mongoose = require("mongoose");

const JsonSchema = new mongoose.Schema({
  name: String,
  data: mongoose.Schema.Types.Mixed,
});

module.exports = mongoose.model("JsonData", JsonSchema);