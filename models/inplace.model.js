const mongoose = require('mongoose');

const inplaceSchema = new mongoose.Schema({
  articleType: {
    type: String,
    required: true,
    trim: true
  },
    title: {
    type: String,
    required: true
  },
  username: {
    type: String,
    required: true,
    trim: true
  },
  summary: {
    type: String,
    required: true
  },
  paragraph: {
    type: String
  },
  coverimage:{
    type:String,
    default: "",
  },
  createdAt:{
    type:Date,
    default: Date.now
  }
  //react hook
  //caraosal
});

const inplace = mongoose.model('inplace', inplaceSchema);

module.exports = inplace;