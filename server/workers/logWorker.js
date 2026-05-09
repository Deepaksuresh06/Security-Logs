require("dotenv").config();

const { Worker } = require("bullmq");
const LogFile = require("../models/logFileModel");
const redisConnection = require("../config/redis");
const connectDB = require("../config/db");

connectDB();

const worker = new Worker(
  "log-processing-queue",

  async (job) => {
    console.log("Job received:", job.id);
    console.log("Job data:", job.data);

    const { logFileId, filePath } = job.data;

    await LogFile.findByIdAndUpdate(logFileId, {
      status: "processing"
    });

    console.log("Processing log file:", filePath);

    await new Promise((resolve) => setTimeout(resolve, 3000));

    await LogFile.findByIdAndUpdate(logFileId, {
      status: "completed"
    });

    return {
      message: "Log file processed successfully",
      logFileId
    };
  },

  {
    connection: redisConnection
  }
);

worker.on("completed", (job) => {
  console.log(`Job ${job.id} completed`);
});

worker.on("failed", (job, err) => {
  console.error(`Job ${job.id} failed:`, err.message);
});