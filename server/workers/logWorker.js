require("dotenv").config();

const { Worker } = require("bullmq");
const LogFile = require("../models/logFileModel");
const redisConnection = require("../config/redis");
const connectDB = require("../config/db");
const parsedLogModel = require("../models/ParsedLogModel");
const fs = require("fs"); 
const detectThreat = require("./detectThreat");
const Threat = require("../models/ThreatsModel");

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
    
    const fileContent = fs.readFileSync(filePath, "utf-8");

    const lines = fileContent
      .split("\n")
      .map(l => l.trim())
      .filter(Boolean);

    const docs = [];
    const invalidLogs = [];

    for (const line of lines) {
      const parts = line.split(" ");

      if (parts.length < 4) {
        invalidLogs.push({ reason: "too_short", line });
        continue;
      }

      const date = parts[0];
      const time = parts[1];
      const level = parts[2].toLowerCase();

      const ip_address = parts[parts.length - 1];
      const message = parts.slice(3, -1).join(" ");

      const timestamp = new Date(`${date}T${time}`);

      if (isNaN(timestamp.getTime())) {
        invalidLogs.push({ reason: "invalid_date", line });
        continue;
      }

      docs.push({
        level,
        message,
        ip_address,
        logFileId,
        timestamp,
      });
    }

    console.log(docs[0]);

    let result;
    try {
    result = await parsedLogModel.insertMany(docs);
    console.log("Inserted:", result.length);
    } 
    catch (err) {
        console.error("INSERT ERROR:");
        console.error(err);
    }

    console.log("=================================");
    console.log("Docs length:", docs.length);
    console.log("Result:", result);
    console.log("Is Array:", Array.isArray(result));
    console.log("Result length:", result.length);

    console.log(
        "Total ParsedLogs:",
        await parsedLogModel.countDocuments()
    );
    console.log("=================================");

    if (invalidLogs.length > 0) {
      console.log("Sample invalid log:", invalidLogs.slice(0, 3));
    }

    const threats = await detectThreat(logFileId);
    console.log(`Detected ${threats.length} threats`);

    if (threats.length > 0) {
        await Threat.insertMany(threats);
    }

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