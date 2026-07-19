const mongoose = require ('mongoose');

const parsedLogSchema = new mongoose.Schema({
    level : {
        type: String,
        enum: ['info', 'warn', 'error']
    },
    message: String,
    ip_address: String,
    logFileId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'LogFile'
    },
    timestamp: Date
});

module.exports = mongoose.model('ParsedLog', parsedLogSchema);