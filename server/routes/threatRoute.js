const express  = require('express');
const router = express.Router();

const { getThreatsByLogFile } = require('../controllers/threatController');

router.get('/threats/:logFileId', getThreatsByLogFile);

module.exports = router;