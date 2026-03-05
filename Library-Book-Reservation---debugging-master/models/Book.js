const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  author: {
    type: String,
    required: true,
  },
  isAvailable: {
    type: Boolean,
    default: true,
  },
  addedAt: {
    type: Date,
    // Date.now() sets a static timestamp, Use Date.now for dynamic execution on creation.
    default: Date.now(),
  },
});

module.exports = mongoose.model("Book", bookSchema);
