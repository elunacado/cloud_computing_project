const express = require('express');
const router = express.Router();
const quoteController = require('../controllers/quoteController.controller.js');

router.get('/', quoteController.getQuotes);
router.post('/', quoteController.createQuote);

module.exports = router;