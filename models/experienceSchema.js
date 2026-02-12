const mongoose = require('mongoose')

const experienceSchema = new mongoose.Schema(
  {
    category: {
      type: String, 
      required: true
    },
    position: {
      type: String, 
      required: true
    },
    company: {
      type: String,
      required: true
    },
    period: {
      type: String, 
      required: true
    },
    place: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
)

module.exports = mongoose.model('Experience', experienceSchema)
