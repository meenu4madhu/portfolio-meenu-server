const mongoose = require('mongoose')

const educationSchema = new mongoose.Schema(
  {
    level: {
      type: String, // Bachelors, Higher Secondary, SSLC
      required: true
    },
    degree: {
      type: String, // BCA, Science, Commerce etc.
      required: true
    },
    institute: {
      type: String,
      required: true
    },
    boardOrUniversity: {
      type: String,
      required: true
    },
    startDate: {
      type: Date,
      required: true
    },
    endDate: {
      type: Date,
      required: true
    },
    score: {
      type: String, 
      required: true
    }
  },
  { timestamps: true }
)

module.exports = mongoose.model('Education', educationSchema)
