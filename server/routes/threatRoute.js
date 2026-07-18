const express  = require('express');
const router = express.Router();

const { getThreatsByLogFile, getAllThreats } = require('../controllers/threatController');

router.get('/:logFileId', getThreatsByLogFile);
router.get('/', getAllThreats);

module.exports = router;