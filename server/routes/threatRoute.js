const express  = require('express');
const router = express.Router();

const { displayThreat } = require('../controllers/threatController');

router.get('/threats/:logFileId', displayThreat);

module.exports = router;