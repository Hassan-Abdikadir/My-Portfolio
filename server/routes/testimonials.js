const express = require('express')
const router = express.Router()
const { protect, adminOnly } = require('../middleware/auth')
const { getTestimonials, createTestimonial } = require('../controllers/testimonialController')

router.route('/')
  .get(getTestimonials)
  .post(protect, adminOnly, createTestimonial)

module.exports = router
