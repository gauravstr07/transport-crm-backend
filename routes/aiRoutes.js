// routes/aiRoutes.js — AI assistant route
const express = require('express');
const router = express.Router();
const { generateResponse } = require('../controllers/aiController');
const { protect } = require('../middleware/auth');

router.post('/generate', protect, generateResponse);

module.exports = router;
