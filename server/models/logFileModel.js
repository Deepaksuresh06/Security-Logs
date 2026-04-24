const mongoose = require('mongoose');

const logFileSchema = new mongoose.Schema({

    fileNmae: String,
    originalName: String,
    filePath: String,
    fileSize: Number,

    status: {
        type: String,
        enum: ['pending', 'processing', 'completed', 'error'],
        default: 'pending'
    }
}, { timestamps: true });

module.exports = mongoose.model('LogFile', logFileSchema);
