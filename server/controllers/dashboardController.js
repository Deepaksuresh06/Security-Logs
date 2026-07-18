const Threat = require('../models/ThreatsModel');
const LogFile = require('../models/logFileModel');
const ParsedLog = require('../models/parsedLogModel');

exports.getDashboardStats = async (req, res) => {
    try {
        const [
            totalUploads,
            totalParsedLogs,
            totalThreats,
            dashboardStats
        ] = await Promise.all([
            LogFile.countDocuments(),
            ParsedLog.countDocuments(),
            Threat.countDocuments(),
            Threat.aggregate([
                {
                    //just aggregate all the thing in one block
                    $facet: {
                        severity: [
                            { $group: { _id: "$severity", count: { $sum: 1 } } }
                        ],
                        threatTypes: [
                            { $group: { _id: "$type", count: { $sum: 1 } } }
                        ],
                        uniqueIPs: [
                            { $group: { _id: "$ipAddress"} },
                            { $count: "count" }
                        ]
                    }
                }
            ])
        ]);

        const severityMap = {};
        dashboardStats[0].severity.forEach(item => {
            severityMap[item._id] = item.count;
        });

        const threatTypeMap = {};
        dashboardStats[0].threatTypes.forEach(item => {
            threatTypeMap[item._id] = item.count;
        });

        const uniqueSuspiciousIPs =
            dashboardStats[0].uniqueIPs[0]?.count || 0;

        return res.status(200).json({
            success: true,
            stats: {
                totalUploads,
                totalParsedLogs,
                totalThreats,

                highThreats: severityMap.High || 0,
                mediumThreats: severityMap.Medium || 0,
                lowThreats: severityMap.Low || 0,

                bruteForce: threatTypeMap["Brute Force"] || 0,
                errorSpike: threatTypeMap["Error Spike"] || 0,
                suspiciousAccess: threatTypeMap["Suspicious Access"] || 0,

                uniqueSuspiciousIPs
            }
        });

    } 
    catch (err) {
        console.error("Dashboard Error:", err);
        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
};