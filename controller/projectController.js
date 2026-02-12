const Project = require('../models/projectSchema')

// view project details
exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 })
    res.status(200).json(projects)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// add project details
exports.addProject = async (req, res) => {
  try {
    const project = new Project(req.body)
    await project.save()

    res.status(201).json({
      message: "Project added successfully",
      project
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}


// update project details
exports.updateProject = async (req, res) => {
  try {
    const { id } = req.params

    const updatedProject = await Project.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    )

    if (!updatedProject) {
      return res.status(404).json({
        message: "Project not found"
      })
    }

    res.status(200).json({
      message: "Project updated",
      project: updatedProject
    })

  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}


// delete project details
exports.deleteProject = async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id)

    res.status(200).json({
      message: "Project deleted successfully"
    })

  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}
