const express = require('express');
const router = express.Router();
const queryController = require('../controllers/queryController');
const authMiddleware = require('../middleware/authMiddleware');

// POST /api/ask-jiji
router.post('/ask-jiji', authMiddleware, queryController.askJiji);

// Health check
router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    service: 'Learn with Jiji API'
  });
});

module.exports = router;
