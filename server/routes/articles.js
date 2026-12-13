const express = require('express')
const router = express.Router()
const { protect, adminOnly } = require('../middleware/auth')
const { getArticles, getArticleById, createArticle } = require('../controllers/articleController')

router.get('/', getArticles)
router.get('/:id', getArticleById)
router.post('/', protect, adminOnly, createArticle)

module.exports = router
