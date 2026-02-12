const about = require('../models/aboutSchema')
// add or update adout data
exports.upsertAbout = async (req, res) => {
  try {
    const abouts = await about.findOneAndUpdate(
      {},              
      req.body,        
      {
        new: true,
        upsert: true   
      }
    )

    res.status(200).json({
      message: 'About data saved successfully',
      abouts
    })
  } catch (err) {
    res.status(500).json(err)
  }
}

// get about data
exports.getAboutController = async (req, res) => {
  try {
    const aboutData = await about.findOne()

    if (!aboutData) {
      return res.status(404).json({ message: 'About data not found' })
    }

    res.status(200).json(aboutData)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: err.message })
  }
}