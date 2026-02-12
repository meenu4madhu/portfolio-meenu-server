const mongoose = require('mongoose')

const certificationSchema = new mongoose.Schema(
  {
    certificateName: {
      type: String,
      required: true
    },
    issuedBy: {
      type: String,
      required: true
    },
    issueDate: {
      type: Date,
      required: false
    }
  },
  { timestamps: true }
)

module.exports = mongoose.model('Certification', certificationSchema)
