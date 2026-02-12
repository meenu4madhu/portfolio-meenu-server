const Resume = require('../models/resumeSchema')

// get resume
exports.upsertResume = async (req, res) => {
  try {
    const { resumeImage } = req.body

    if (!resumeImage) {
      return res.status(400).json({
        message: 'Resume image URL is required'
      })
    }

    const resume = await Resume.findOneAndUpdate(
      {},                          // only one document
      { resumeImage },
      { new: true, upsert: true }
    )

    res.status(200).json({
      message: 'Resume saved successfully',
      resume
    })

  } catch (err) {
    res.status(500).json({
      error: err.message
    })
  }
}


// show resume
exports.getResume = async (req, res) => {
  try {
    const resume = await Resume.findOne()

    if (!resume) {
      return res.status(404).json({
        message: 'Resume not found'
      })
    }

    res.status(200).json(resume)

  } catch (err) {
    res.status(500).json({
      error: err.message
    })
  }
}
