const Experience = require('../models/experienceSchema')


// get experience 
exports.getExperience = async (req, res) => {
  try {
    const experience = await Experience.find().sort({ createdAt: -1 })
    res.status(200).json(experience)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}


// add experience
exports.addExperience = async (req, res) => {
  try {
    const experience = new Experience(req.body)
    await experience.save()

    res.status(201).json({
      message: 'Experience added successfully',
      experience
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// remove experience
exports.deleteExperience = async (req, res) => {
  try {
    await Experience.findByIdAndDelete(req.params.id)
    res.status(200).json({ message: 'Experience removed successfully' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// UPDATE EXPERIENCE
exports.updateExperience = async (req, res) => {
  try {
    const { id } = req.params

    const updatedExperience = await Experience.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    )

    if (!updatedExperience) {
      return res.status(404).json({ message: 'Experience not found' })
    }

    res.status(200).json({
      message: 'Experience updated successfully',
      experience: updatedExperience
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}
