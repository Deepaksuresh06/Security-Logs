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
            jobId: job.id,
            logFileId : newFile._id.toString()
        });
    } catch (err) {
        console.error('Error uploading file:', err);
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

exports.getAllLogs = async (req, res) => {
    try {
        const uploadedFiles = await LogFile.find()
            .select("originalName status fileSize createdAt")
            .sort({createdAt: -1});
            
        if(uploadedFiles.length === 0) 
            return res.status(200).json({
                success: true,
                uploadedFiles: []
            });

        return res.status(200).json({
            success: true,
            uploadedFiles
        });
    }
    catch (err) {
        console.log("Error in showing uploads :", err);
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
}

exports.getLogFile = async (req, res) => {
    try {
        const { logFileId } = req.params;

        const uploadedFile = await LogFile.findById(logFileId);
        if(!uploadedFile) 
            return res.status(404).json({ message: "No Log File Found"} );

        return res.status(200).json({
            success: true,
            uploadedFile
        });
    }
    catch (err) {
        console.log("Error occured :", err);
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
}