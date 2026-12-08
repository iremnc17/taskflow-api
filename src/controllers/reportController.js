const reportService = require("../services/reportService");

const completedReport = async (req, res, next) => {
  try {
    const report = await reportService.getCompletedReport();
    return res.status(200).json({
      success: true,
      data: report
    });
  } catch (err) {
    return next(err);
  }
};

const pendingReport = async (req, res, next) => {
  try {
    const report = await reportService.getPendingReport();
    return res.status(200).json({
      success: true,
      data: report
    });
  } catch (err) {
    return next(err);
  }
};

const summaryReport = async (req, res, next) => {
  try {
    const report = await reportService.getSummaryReport();
    return res.status(200).json({
      success: true,
      data: report
    });
  } catch (err) {
    return next(err);
  }
};

module.exports = {
  completedReport,
  pendingReport,
  summaryReport
};