const express = require('express')
const router = express.Router()
const adminAuth=require('../middleware/adminAuth')
const aboutController = require('../controller/aboutController')
const skillController=require('../controller/skillsController')
const experienceController = require('../controller/experienceController')
const educationController = require('../controller/educationController')
const certificationController = require('../controller/certificateController')
const resumeController = require('../controller/resumeController')
const projectController = require('../controller/projectController')
const contactController = require('../controller/contactController')

// add about
router.put('/about',adminAuth,aboutController.upsertAbout)
// get about
router.get('/show-about',aboutController.getAboutController)
// add skills
router.post('/skills/add', adminAuth, skillController.addSkillController)
// GET sKILLS
router.get('/skills', skillController.getSkillsController)
// REMOVE skills
router.delete('/skills/remove', adminAuth, skillController.removeSkillController)
// add experience
router.post('/experience-add', adminAuth, experienceController.addExperience)
// show experience
router.get('/experience', experienceController.getExperience)
// remove experience
router.delete('/experience/:id', adminAuth, experienceController.deleteExperience)
// UPDATE EXP
router.put('/experience/update/:id',adminAuth,experienceController.updateExperience)
// show education
router.get('/education-view', educationController.getEducation)
// add education
router.post('/education-details', adminAuth, educationController.addEducation)
// update education
router.put('/education/:id', adminAuth, educationController.updateEducation)
// delete
router.delete('/education/:id', adminAuth, educationController.deleteEducation)
// show certficates
router.get('/certifications-view', certificationController.getCertifications)
// add certficates
router.post('/certifications-details', adminAuth, certificationController.addCertification)
// update certficates
router.put('/certification/update/:id', adminAuth, certificationController.updateCertification)
// detete certficates
router.delete('/certification/:id', adminAuth, certificationController.deleteCertification)
// show resume
router.get('/resume', resumeController.getResume)
// add resume
router.put('/resume/upload', adminAuth, resumeController.upsertResume)
// show projects
router.get('/projects', projectController.getProjects)
// add projects
router.post('/projectsDetails', adminAuth, projectController.addProject)
// update projects
router.put('/projects/:id', adminAuth, projectController.updateProject)
// delete projects
router.delete('/project/remove/:id', adminAuth, projectController.deleteProject)
// contact
router.post('/contact', contactController.sendMessage)


module.exports = router
