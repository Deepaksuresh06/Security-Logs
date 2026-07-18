const mongoose = require('mongoose');

const threatSchema = new mongoose.Schema({
    type : {
        type: String,
        enum: ['Brute Force', 'Error Spike', 'Suspicious Access']
    },
    severity : {
        type: String,
        enum: ['Low', 'Medium', 'High']
    },
    ipAddress : String,
    description : String,
    logFileId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'LogFile'
    }

},{ timestamps: true });

module.exports = mongoose.model('Threats', threatSchema);