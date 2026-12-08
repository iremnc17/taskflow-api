const taskService = require("../services/taskService");

const getAllTasks = async (req, res, next) => {
  try {
    const result = await taskService.queryTasks(req.query);
    return res.status(200).json({
      success: true,
      count: result.items.length,
      data: result.items,
      pagination: result.pagination
    });
  } catch (err) {
    return next(err);
  }
};

const searchTasks = async (req, res, next) => {
  try {
    const { keyword, q, ...rest } = req.query;
    const searchTerm = keyword || q;

    if (!searchTerm || String(searchTerm).trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: "Arama yapabilmek icin 'keyword' parametresi gondermelisiniz."
      });
    }

    const result = await taskService.queryTasks({
      ...rest,
      keyword: searchTerm
    });

    return res.status(200).json({
      success: true,
      keyword: String(searchTerm).trim(),
      count: result.items.length,
      data: result.items,
      pagination: result.pagination
    });
  } catch (err) {
    return next(err);
  }
};

const getTasksByAssignee = async (req, res, next) => {
  try {
    const { assignee } = req.params;
    const result = await taskService.queryTasks({
      ...req.query,
      assignee
    });

    return res.status(200).json({
      success: true,
      assignee,
      count: result.items.length,
      data: result.items,
      pagination: result.pagination
    });
  } catch (err) {
    return next(err);
  }
};

const getTaskById = async (req, res, next) => {
  try {
    const task = await taskService.getTaskById(req.params.id);
    return res.status(200).json({
      success: true,
      data: task
    });
  } catch (err) {
    return next(err);
  }
};

const createTask = async (req, res, next) => {
  try {
    const createdTask = await taskService.createTask(req.body);
    return res.status(201).json({
      success: true,
      message: "Gorev basariyla olusturuldu.",
      data: createdTask
    });
  } catch (err) {
    return next(err);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const updatedTask = await taskService.updateTask(req.params.id, req.body);
    return res.status(200).json({
      success: true,
      message: "Gorev basariyla guncellendi.",
      data: updatedTask
    });
  } catch (err) {
    return next(err);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const deletedTask = await taskService.deleteTask(req.params.id);
    return res.status(200).json({
      success: true,
      message: "Gorev basariyla silindi.",
      data: deletedTask
    });
  } catch (err) {
    return next(err);
  }
};

module.exports = {
  getAllTasks,
  searchTasks,
  getTasksByAssignee,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};