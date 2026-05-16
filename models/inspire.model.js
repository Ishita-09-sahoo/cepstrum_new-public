const mongoose = require('mongoose');

const inspireSchema = new mongoose.Schema({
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
  createdBy: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
  required: true
}
  //react hook
  //caraosal
});

const inspire = mongoose.model('inspire', inspireSchema);

module.exports = inspire;