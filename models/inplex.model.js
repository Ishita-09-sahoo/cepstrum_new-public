const mongoose = require("mongoose");

const experienceSchema = new mongoose.Schema({
  rounds: [
    {
      round: {type: Number, required: true},
      type: {type: String, required: true, trim:true},
      difficulty: {type: String, required: true, trim: true},
      description: {type: String, required: true}
    }
  ]
})

const InplexSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },

  year: {
    type: Number,
    required: true,
  },

  program: {
    //btech/mtech/etc.
    type: String,
    required: true,
  },

  branch: {
    type: String,
    required: true,
  },

  contact: {
    type: String,
  },

  company: {
    type: String,
    required: true,
  },

  profile: {
    type: String,
    required: true,
  },

  linkedin: {
    type: String,
    trim: true,
  },

  resume: {
    type: String,
    trim: true,
  },

  coverimage: {
    type: String,
    default: "",
  },

  resources: {
    //from react form clarify
  },

  createdBy: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
  required: true
  },

  experiences: [experienceSchema],
});

const inplex = mongoose.model('inplex', InplexSchema);

module.exports = inplex;
