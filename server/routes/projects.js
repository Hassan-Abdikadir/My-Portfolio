const express = require('express')
const router = express.Router()
const { protect, adminOnly } = require('../middleware/auth')
const { getProjects, getProjectById, createProject } = require('../controllers/projectController')

router.route('/')
  .get(getProjects)
  .post(protect, adminOnly, createProject)

router.route('/:id')
  .get(getProjectById)

module.exports = router
