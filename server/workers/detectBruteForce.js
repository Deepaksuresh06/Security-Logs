const ParsedLog = require("../models/ParsedLogModel");

async function detectBruteForce(logFileId) {
    const result = await ParsedLog.aggregate([
        {
            $match: {
                logFileId,
                message: { $regex: "Failed login", $options: "i" }
            }
        },
        {
            $group: {
                _id: "$ip_address",
                count: { $sum: 1 }
            }
        },
        {
            $match: {
                count: { $gte: 5 }
            }
        }
    ]);

    return result.map(item => ({

        type: "Brute Force",
        severity:
            (item.count >= 10) ? "High" : "Medium",
        ipAddress: item._id,
        description: `${item.count} failed login attempts detected`,
        logFileId

    }));
}

async function detectErrorSpike(logFileId) {

    const result = await ParsedLog.aggregate([
        {
            $match: {
                logFileId,
                level: "error"
            }
        },
        {
            $group: {
                _id: "$ip_address",
                count: { $sum: 1 }
            }
        },
        {
            $match: {
                count: { $gte: 3 }
            }
        }
    ]);

    return result.map(item => ({
        type: "Error Spike",
        severity:
            (item.count >= 10) ? "High"
            : (item.count >= 6) ? "Medium" : "Low",

        ipAddress: item._id,
        description: `${item.count} error logs detected`,
        logFileId

    }));
}

async function detectSuspiciousAccess(logFileId) {

    const result = await ParsedLog.aggregate([
        {
            $match: {
                logFileId,
                message: {
                    $regex: "Suspicious|admin",
                    $options: "i"
                }
            }
        },
        {
            $group: {
                _id: "$ip_address",
                count: { $sum: 1 }
            }
        },
        {
            $match: {
                count: { $gte: 1 }
            }
        }
    ]);

    return result.map(item => ({

        type: "Suspicious Access",
        severity: (item.count >= 3 )? "High" : "Medium",
        ipAddress: item._id,
        description: `${item.count} suspicious access attempts detected`,
        logFileId

    }));
}

async function detectThreat(logFileId) {
    const threats = [];

    threats.push(...await detectBruteForce(logFileId));
    threats.push(...await detectErrorSpike(logFileId));
    threats.push(...await detectSuspiciousAccess(logFileId));

    return threats;
}

module.exports = detectThreat;