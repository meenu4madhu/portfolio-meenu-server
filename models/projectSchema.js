const mongoose = require('mongoose')

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },

    category: {
      type: String,
      enum: ['Internship', 'Academic', 'Personal'],
      required: true
    },

    duration: {
      type: String
    },

    description: {
      type: String,
      required: true
    },

    frontendTech: [String],
    backendTech: [String],
    databaseTech: [String],

    githubLink: String,
    liveLink: String
  },
  { timestamps: true }
)

module.exports = mongoose.model('Project', projectSchema)
