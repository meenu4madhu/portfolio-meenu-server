const skillModel =require('../models/skillsSchema')

exports.getSkillsController = async (req, res) => {
  try {
    const skills = await skillModel.findOne()
    res.status(200).json(
      skills || { technicalSkills: [], softSkills: [] }
    )
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}


// add skills
exports.addSkillController = async (req, res) => {
  try {
    const { type, skill } = req.body

    let skills = await skillModel.findOne()
    if (!skills) {
      skills = new skillModel()
    }

    if (type === 'technical') {
      if (!skills.technicalSkills.includes(skill)) {
        skills.technicalSkills.push(skill)
      }
    } else if (type === 'soft') {
      if (!skills.softSkills.includes(skill)) {
        skills.softSkills.push(skill)
      }
    } else {
      return res.status(400).json({ message: 'Invalid skill type' })
    }

    await skills.save()
    res.status(200).json({
      message: 'Skill added successfully',
      skills
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}


// REMOVE SKILLS
exports.removeSkillController = async (req, res) => {
  try {
    const { type, skill } = req.body

    const skills = await skillModel.findOne()
    if (!skills) {
      return res.status(404).json({ message: 'Skills not found' })
    }

    if (type === 'technical') {
      skills.technicalSkills = skills.technicalSkills.filter(
        (s) => s !== skill
      )
    } else if (type === 'soft') {
      skills.softSkills = skills.softSkills.filter(
        (s) => s !== skill
      )
    } else {
      return res.status(400).json({ message: 'Invalid skill type' })
    }

    await skills.save()
    res.status(200).json({
      message: 'Skill removed successfully',
      skills
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}