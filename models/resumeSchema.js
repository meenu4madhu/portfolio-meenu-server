const mongoose = require('mongoose')

const resumeSchema = new mongoose.Schema(
  {
    resumeImage: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
)

module.exports = mongoose.model('Resume', resumeSchema)
