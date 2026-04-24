const express = require('express');
const router = express.Router();

const upload = require('../middlewares/uploadMiddleware');
const { uploadLogFile } = require('../controllers/logController');

router.post('/upload', upload.single('logFile'), uploadLogFile);

module.exports = router;