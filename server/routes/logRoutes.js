const express = require('express');
const router = express.Router();

const upload = require('../middlewares/uploadMiddleware');
const { uploadLogFile, getAllLogs, getLogFile } = require('../controllers/logController');

router.post('/upload', upload.single('logFile'), uploadLogFile);
router.get("/", getAllLogs);
router.get("/:logFileId", getLogFile);

module.exports = router;