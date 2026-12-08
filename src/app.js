const express = require("express");
const requestLogger = require("./middlewares/logger");
const taskRoutes = require("./routes/taskRoutes");
const reportRoutes = require("./routes/reportRoutes");
const { notFoundHandler, errorHandler } = require("./middlewares/errorHandler");

const app = express();

app.use(express.json());
app.use(requestLogger);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    service: "TASKFLOW REST API",
    version: "1.0.0",
    endpoints: {
      tasks: "/tasks",
      reports: "/reports"
    }
  });
});

app.use("/tasks", taskRoutes);
app.use("/reports", reportRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;