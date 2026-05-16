const mongoose = require('mongoose');

const librarySchema = new mongoose.Schema({
    title: {
    type: String,
    required: true
  },
  edition: {
    type: Number,
  },
  topic: {
    type: String,
  },
});

const library = mongoose.model('library', librarySchema);

module.exports = library;