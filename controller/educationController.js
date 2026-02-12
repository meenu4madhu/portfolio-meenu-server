const Education = require('../models/educationModel')


// get education details
exports.getEducation = async (req, res) => {
  try {
    const education = await Education.find().sort({ startDate: -1 })
    res.status(200).json(education)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// add education details
exports.addEducation = async (req, res) => {
  try {
    const education = new Education(req.body)
    await education.save()

    res.status(201).json({
      message: 'Education added successfully',
      education
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// update education details
exports.updateEducation = async (req, res) => {
  try {
    const { id } = req.params

    const updatedEducation = await Education.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    )

    if (!updatedEducation) {
      return res.status(404).json({ message: 'Education not found' })
    }

    res.status(200).json({
      message: 'Education updated successfully',
      education: updatedEducation
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// delete education details
exports.deleteEducation = async (req, res) => {
  try {
    await Education.findByIdAndDelete(req.params.id)
    res.status(200).json({ message: 'Education removed successfully' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}