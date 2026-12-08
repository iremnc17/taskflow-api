const fs = require("fs");
const path = require("path");

const logsDir = path.join(__dirname, "../../logs");
const logFilePath = path.join(logsDir, "access.log");

if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

const requestLogger = (req, res, next) => {
  const startTime = Date.now();
  const timestamp = new Date().toISOString();

  res.on("finish", () => {
    const durationMs = Date.now() - startTime;
    const logLine = `[${timestamp}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${durationMs}ms)\n`;

    console.log(logLine.trim());
    fs.appendFile(logFilePath, logLine, (err) => {
      if (err) {
        console.error("Log write error:", err.message);
      }
    });
  });

  next();
};

module.exports = requestLogger;