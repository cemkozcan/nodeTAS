const { readJSONFile, writeJSONFile } = require("../utils/readwrite");
const path = require("path");
const LOGS_PATH = path.join(__dirname, "../../data/logs/logs.json");

const logger = (req, res, next) => {
    const timestamp = new Date().toISOString();
    const logs = {
        method: req.method,
        url: req.originalUrl,
        status: res.statusCode,
        timestamp: timestamp,
    };

    readJSONFile(LOGS_PATH)
        .then((data) => {
            data.push(logs);
            return writeJSONFile(LOGS_PATH, data);
        })
        .catch((err) => {
            console.error("Error logging request:", err);
        }); 
  next();
};

module.exports = logger;