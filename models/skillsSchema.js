const mongoose = require('mongoose')

const skillSchema = new mongoose.Schema(
  {
    technicalSkills: {
      type: [String],
      default: []
    },
    softSkills: {
      type: [String],
      default: []
    }
  },
  { timestamps: true }
)

module.exports = mongoose.model('Skill', skillSchema)