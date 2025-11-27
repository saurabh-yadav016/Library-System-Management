const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  category: { type: String, default: "General" },
  available: { type: Boolean, default: true },
  serialNumber: { type: String, required: true, unique: true }
});

module.exports = mongoose.model("Book", bookSchema);
