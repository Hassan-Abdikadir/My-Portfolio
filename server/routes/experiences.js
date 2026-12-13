const express = require('express')
const router = express.Router()
const { protect, adminOnly } = require('../middleware/auth')
const { getExperiences, createExperience } = require('../controllers/experienceController')

router.route('/')
  .get(getExperiences)
  .post(protect, adminOnly, createExperience)

module.exports = router
