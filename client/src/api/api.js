import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api",
});

// Dashboard
export const getDashboardStats = () => {
  return api.get("/dashboard");
};

// Upload Log
export const uploadLog = (formData) => {
  return api.post("/logs/upload", formData);
};

// Upload History
export const getAllLogs = () => {
  return api.get("/logs");
};

// Particular Log
export const getLogById = (logFileId) => {
  return api.get(`/logs/${logFileId}`);
};

// All Threats
export const getAllThreats = () => {
  return api.get("/threats");
};

// Particular Log Threats
export const getThreatsByLog = (logFileId) => {
  return api.get(`/threats/${logFileId}`);
};

export default api;