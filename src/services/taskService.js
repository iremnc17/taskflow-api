const fs = require("fs").promises;
const path = require("path");

const dataFilePath = path.join(__dirname, "../../data/tasks.json");

const readAllTasks = async () => {
  const rawContent = await fs.readFile(dataFilePath, "utf-8");
  const parsed = JSON.parse(rawContent);
  return Array.isArray(parsed) ? parsed : [];
};

const writeAllTasks = async (tasks) => {
  const tempPath = `${dataFilePath}.tmp`;
  await fs.writeFile(tempPath, JSON.stringify(tasks, null, 2), "utf-8");
  await fs.rename(tempPath, dataFilePath);
};

const queryTasks = async (options = {}) => {
  const {
    status,
    priority,
    keyword,
    assignee,
    projectName,
    sort = "id",
    order = "asc",
    page,
    limit
  } = options;

  let tasks = await readAllTasks();

  if (status) {
    const normalizedStatus = String(status).trim().toLowerCase();
    tasks = tasks.filter((task) => task.status.toLowerCase() === normalizedStatus);
  }

  if (priority) {
    const normalizedPriority = String(priority).trim().toLowerCase();
    tasks = tasks.filter((task) => task.priority.toLowerCase() === normalizedPriority);
  }

  if (assignee) {
    const normalizedAssignee = String(assignee).trim().toLowerCase();
    tasks = tasks.filter((task) => task.assignee.toLowerCase() === normalizedAssignee);
  }

  if (projectName) {
    const normalizedProject = String(projectName).trim().toLowerCase();
    tasks = tasks.filter((task) => (task.projectName || "").toLowerCase() === normalizedProject);
  }

  if (keyword && String(keyword).trim().length > 0) {
    const normalizedKeyword = String(keyword).trim().toLowerCase();
    tasks = tasks.filter(
      (task) =>
        task.title.toLowerCase().includes(normalizedKeyword) ||
        task.description.toLowerCase().includes(normalizedKeyword) ||
        task.assignee.toLowerCase().includes(normalizedKeyword) ||
        (task.projectName || "").toLowerCase().includes(normalizedKeyword)
    );
  }

  const allowedSortFields = ["id", "title", "status", "priority", "assignee", "createdAt", "updatedAt"];
  const sortField = allowedSortFields.includes(sort) ? sort : "id";
  const sortDirection = String(order).toLowerCase() === "desc" ? -1 : 1;

  tasks.sort((a, b) => {
    const valA = a[sortField];
    const valB = b[sortField];

    if (typeof valA === "number" && typeof valB === "number") {
      return (valA - valB) * sortDirection;
    }

    return String(valA).localeCompare(String(valB)) * sortDirection;
  });

  const totalItems = tasks.length;

  if (page !== undefined || limit !== undefined) {
    const parsedPage = Math.max(parseInt(page, 10) || 1, 1);
    const parsedLimit = Math.max(parseInt(limit, 10) || 10, 1);
    const totalPages = Math.max(Math.ceil(totalItems / parsedLimit), 1);
    const startIndex = (parsedPage - 1) * parsedLimit;
    const paginatedItems = tasks.slice(startIndex, startIndex + parsedLimit);

    return {
      items: paginatedItems,
      pagination: {
        totalItems,
        totalPages,
        currentPage: parsedPage,
        limit: parsedLimit,
        hasNextPage: parsedPage < totalPages,
        hasPrevPage: parsedPage > 1
      }
    };
  }

  return {
    items: tasks,
    pagination: null
  };
};

const getTaskById = async (id) => {
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    const error = new Error("Gecersiz gorev ID degeri.");
    error.statusCode = 400;
    throw error;
  }

  const tasks = await readAllTasks();
  const found = tasks.find((task) => task.id === numericId);

  if (!found) {
    const error = new Error(`${numericId} ID'li gorev bulunamadi.`);
    error.statusCode = 404;
    throw error;
  }

  return found;
};

const createTask = async (payload) => {
  const tasks = await readAllTasks();
  const maxId = tasks.reduce((max, item) => (item.id > max ? item.id : max), 0);
  const now = new Date().toISOString();

  const newTask = {
    id: maxId + 1,
    title: payload.title,
    description: payload.description,
    status: payload.status || "pending",
    priority: payload.priority,
    assignee: payload.assignee,
    projectName: payload.projectName || "TaskFlow General",
    createdAt: now,
    updatedAt: now
  };

  tasks.push(newTask);
  await writeAllTasks(tasks);
  return newTask;
};

const updateTask = async (id, updates) => {
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    const error = new Error("Gecersiz gorev ID degeri.");
    error.statusCode = 400;
    throw error;
  }

  const tasks = await readAllTasks();
  const index = tasks.findIndex((task) => task.id === numericId);

  if (index === -1) {
    const error = new Error(`${numericId} ID'li gorev bulunamadi.`);
    error.statusCode = 404;
    throw error;
  }

  const currentTask = tasks[index];
  const updatedTask = {
    ...currentTask,
    ...updates,
    id: currentTask.id,
    createdAt: currentTask.createdAt,
    updatedAt: new Date().toISOString()
  };

  tasks[index] = updatedTask;
  await writeAllTasks(tasks);
  return updatedTask;
};

const deleteTask = async (id) => {
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    const error = new Error("Gecersiz gorev ID degeri.");
    error.statusCode = 400;
    throw error;
  }

  const tasks = await readAllTasks();
  const index = tasks.findIndex((task) => task.id === numericId);

  if (index === -1) {
    const error = new Error(`${numericId} ID'li gorev bulunamadi.`);
    error.statusCode = 404;
    throw error;
  }

  const [deletedTask] = tasks.splice(index, 1);
  await writeAllTasks(tasks);
  return deletedTask;
};

module.exports = {
  readAllTasks,
  queryTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
}