const express = require('express')
const router = express.Router()
const { protect, adminOnly } = require('../middleware/auth')
const {
  loginAdmin,
  getContactMessages,
  deleteContactMessage,
  createProject,
  createSkill,
  getSystemLogs
} = require('../controllers/adminController')

router.post('/login', loginAdmin)
router.get('/messages', protect, adminOnly, getContactMessages)
router.delete('/messages/:id', protect, adminOnly, deleteContactMessage)
router.post('/projects', protect, adminOnly, createProject)
router.post('/skills', protect, adminOnly, createSkill)
router.get('/logs', protect, adminOnly, getSystemLogs)

module.exports = router
