const { readAllTasks } = require("./taskService");

const getCompletedReport = async () => {
  const tasks = await readAllTasks();
  const completedTasks = tasks.filter((task) => task.status === "completed");

  return {
    reportType: "completed-tasks",
    completedCount: completedTasks.length,
    tasks: completedTasks
  };
};

const getPendingReport = async () => {
  const tasks = await readAllTasks();
  const pendingTasks = tasks.filter((task) => task.status === "pending");

  return {
    reportType: "pending-tasks",
    pendingCount: pendingTasks.length,
    tasks: pendingTasks
  };
};

const getSummaryReport = async () => {
  const tasks = await readAllTasks();

  const statusBreakdown = {
    pending: 0,
    "in-progress": 0,
    completed: 0
  };

  const priorityBreakdown = {
    low: 0,
    medium: 0,
    high: 0
  };

  const assigneeWorkload = {};

  for (const task of tasks) {
    if (statusBreakdown[task.status] !== undefined) {
      statusBreakdown[task.status] += 1;
    }

    if (priorityBreakdown[task.priority] !== undefined) {
      priorityBreakdown[task.priority] += 1;
    }

    const owner = task.assignee || "unassigned";
    if (!assigneeWorkload[owner]) {
      assigneeWorkload[owner] = {
        total: 0,
        pending: 0,
        inProgress: 0,
        completed: 0
      };
    }

    assigneeWorkload[owner].total += 1;
    if (task.status === "pending") assigneeWorkload[owner].pending += 1;
    if (task.status === "in-progress") assigneeWorkload[owner].inProgress += 1;
    if (task.status === "completed") assigneeWorkload[owner].completed += 1;
  }

  const totalTasks = tasks.length;
  const completedCount = statusBreakdown.completed;
  const completionRate = totalTasks > 0 ? Number(((completedCount / totalTasks) * 100).toFixed(2)) : 0;

  return {
    reportType: "system-summary",
    generatedAt: new Date().toISOString(),
    totalTasks,
    completionRatePercent: completionRate,
    statusBreakdown,
    priorityBreakdown,
    assigneeWorkload
  };
};

module.exports = {
  getCompletedReport,
  getPendingReport,
  getSummaryReport
};