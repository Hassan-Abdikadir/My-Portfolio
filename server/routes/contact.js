const express = require('express')
const router = express.Router()
const { protect, adminOnly } = require('../middleware/auth')
const { submitContact, getMessages } = require('../controllers/contactController')

router.route('/')
  .post(submitContact)
  .get(protect, adminOnly, getMessages)

module.exports = router
