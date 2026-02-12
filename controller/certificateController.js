const Certification = require('../models/certificateSchema')


//    GET CERTIFICATIONS 
exports.getCertifications = async (req, res) => {
  try {
    const certifications = await Certification.find().sort({ createdAt: -1 })
    res.status(200).json(certifications)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}


// ADD CERTIFICATION (Admin)

exports.addCertification = async (req, res) => {
  try {
    const certification = new Certification(req.body)
    await certification.save()

    res.status(201).json({
      message: 'Certification added successfully',
      certification
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}


//    UPDATE CERTIFICATION (Admin)

exports.updateCertification = async (req, res) => {
  try {
    const { id } = req.params

    const updatedCertification = await Certification.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    )

    if (!updatedCertification) {
      return res.status(404).json({ message: 'Certification not found' })
    }

    res.status(200).json({
      message: 'Certification updated successfully',
      certification: updatedCertification
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}


//    DELETE CERTIFICATION (Admin)

exports.deleteCertification = async (req, res) => {
  try {
    await Certification.findByIdAndDelete(req.params.id)
    res.status(200).json({ message: 'Certification removed successfully' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}