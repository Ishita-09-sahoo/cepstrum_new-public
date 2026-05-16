const mongoose = require('mongoose');

const inphaseSchema = new mongoose.Schema({
  pdfUrl: {
    type: String,
    required: true,
    trim: true
  },
    edition: {
    type: String,
    required: true
  },
  coverimage:{
    type:String,
    default: "",
  }

});

const inphase = mongoose.model('inphase', inphaseSchema);

module.exports = inphase;