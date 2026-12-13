const express = require('express')
const router = express.Router()
const { protect, adminOnly } = require('../middleware/auth')
const { getCertifications, createCertification } = require('../controllers/certificationController')

router.route('/')
  .get(getCertifications)
  .post(protect, adminOnly, createCertification)

module.exports = router
