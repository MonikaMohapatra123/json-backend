// const mongoose = require("mongoose");

// const JsonSchema = new mongoose.Schema({
//   name: {
//     type: String,
//     required: true
//   },
//   data: {
//     type: mongoose.Schema.Types.Mixed,
//     required: true
//   }
// });

// module.exports = mongoose.model("JsonData", JsonSchema);

const mongoose = require("mongoose");

const JsonSchema = new mongoose.Schema({
  name: String,
  data: mongoose.Schema.Types.Mixed
});

module.exports = mongoose.model("JsonData", JsonSchema);