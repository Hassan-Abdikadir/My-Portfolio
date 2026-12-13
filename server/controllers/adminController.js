const mongoose = require('mongoose')
const { sendSuccess, sendError } = require('../utils/apiResponse')
const { generateToken } = require('../utils/jwt')
const Contact = require('../models/Contact')
const Project = require('../models/Project')
const Skill = require('../models/Skill')
const ApiLog = require('../models/ApiLog')
const TerminalLog = require('../models/TerminalLog')

exports.loginAdmin = async (req, res) => {
  try {
    const adminUser = process.env.ADMIN_USER
    const adminPass = process.env.ADMIN_PASSWORD
    if (!adminUser || !adminPass) {
      return sendError(res, 'Admin authentication is not configured on the server.', 503)
    }

    const { username, password } = req.body || {}
    if (typeof username !== 'string' || typeof password !== 'string') {
      return sendError(res, 'Username and password are required.', 400)
    }

    if (username === adminUser && password === adminPass) {
      const token = generateToken('admin', 'admin')
      return sendSuccess(res, { token, username }, 'Admin authenticated successfully')
    }
    return sendError(res, 'Invalid Admin Credentials', 401)
  } catch (error) {
    return sendError(res, 'Server Auth Error', 500, error)
  }
}

exports.getContactMessages = async (req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 })
    return sendSuccess(res, messages, 'Contact messages fetched successfully')
  } catch (error) {
    return sendError(res, 'Failed to fetch messages', 500, error)
  }
}

exports.deleteContactMessage = async (req, res) => {
  try {
    const { id } = req.params
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return sendError(res, 'Invalid message ID', 400)
    }
    const deleted = await Contact.findByIdAndDelete(id)
    if (!deleted) {
      return sendError(res, 'Message not found', 404)
    }
    return sendSuccess(res, null, 'Message deleted successfully')
  } catch (error) {
    return sendError(res, 'Failed to delete message', 500, error)
  }
}

exports.createProject = async (req, res) => {
  try {
    const { title, subtitle, description, category, tech, github, live, flagship, featured, gradient } = req.body || {}
    if (!title || !subtitle || !description) {
      return sendError(res, 'Title, subtitle, and description are required fields.', 400)
    }

    const project = await Project.create({
      title: String(title).trim().slice(0, 150),
      subtitle: String(subtitle).trim().slice(0, 250),
      description: String(description).trim().slice(0, 3000),
      category: category ? String(category).trim().slice(0, 80) : 'FullStack App',
      tech: Array.isArray(tech) ? tech.slice(0, 20).map(t => String(t).trim()) : [],
      github: github ? String(github).trim().slice(0, 300) : undefined,
      live: live ? String(live).trim().slice(0, 300) : undefined,
      flagship: Boolean(flagship),
      featured: Boolean(featured),
      gradient: gradient ? String(gradient).trim().slice(0, 200) : undefined,
    })
    return sendSuccess(res, project, 'Project created successfully', 201)
  } catch (error) {
    return sendError(res, 'Failed to create project', 400, error)
  }
}

exports.createSkill = async (req, res) => {
  try {
    const { name, category, level, color } = req.body || {}
    if (!name) {
      return sendError(res, 'Skill name is required.', 400)
    }

    const cleanName = String(name).trim().slice(0, 100)
    const numLevel = Math.max(1, Math.min(100, parseInt(level, 10) || 90))

    const skill = await Skill.create({
      name: cleanName,
      category: category ? String(category).trim().slice(0, 80) : 'Backend',
      level: numLevel,
      color: color ? String(color).trim().slice(0, 30) : undefined,
    })
    return sendSuccess(res, skill, 'Skill created successfully', 201)
  } catch (error) {
    return sendError(res, 'Failed to create skill', 400, error)
  }
}

exports.getSystemLogs = async (req, res) => {
  try {
    const apiLogs = await ApiLog.find().sort({ createdAt: -1 }).limit(15)
    const terminalLogs = await TerminalLog.find().sort({ createdAt: -1 }).limit(15)
    return sendSuccess(res, { apiLogs, terminalLogs }, 'System logs fetched successfully')
  } catch (error) {
    return sendError(res, 'Failed to fetch logs', 500, error)
  }
}
