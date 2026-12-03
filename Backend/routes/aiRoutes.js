
const express = require('express');
const router = express.Router();

const { askAi } = require('../controllers/aiControllers');
const aiLimiter = require('../middleware/ratelimiter');

router.post('/ask', aiLimiter, askAi);

module.exports = router;