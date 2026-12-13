const express = require('express')
const router = express.Router()
const { protect, adminOnly } = require('../middleware/auth')
const { getSkills, createSkill } = require('../controllers/skillController')

router.route('/')
  .get(getSkills)
  .post(protect, adminOnly, createSkill)

module.exports = router
