const LogFile = require('../models/logFileModel');
const logQueue = require('../queues/logQueue');

exports.uploadLogFile = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }
        const newFile = await LogFile.create({
            fileName: req.file.filename,
            originalName: req.file.originalname,
            filePath: req.file.path,
            fileSize: req.file.size,
            status: 'pending'
        });

        const job = await logQueue.add('process-log-file', {
            logFileId: newFile._id.toString(),
            filePath: newFile.filePath
        });

        res.status(201).json({ 
            success: true,
            message: 'File uploaded successfully',
            file: newFile,
            jobId: job.id
        });
    } catch (err) {
        console.error('Error uploading file:', err);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};