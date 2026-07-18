const Threats = require('../models/ThreatsModel');


exports.displayThreat = async (req, res) => {
    try {
        const { logFileId } = req.params;
        const threats = 
            await Threats.find({
                logFileId
                });
        
        if(threats.length === 0)    
            return res.status(404).json({
                message : "Threats not found"
            });
        
        return res.status(200).json({
            success: true,
            threats
        });
    }
    catch (err) {
        console.log('Error occured : ', err);
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};