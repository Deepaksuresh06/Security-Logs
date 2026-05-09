const { Queue } = require('bullmq');
const redisConnection = require('../config/redis');

const logQueue = new Queue('log-processing-queue', {
    connection: redisConnection
});

module.exports = logQueue;