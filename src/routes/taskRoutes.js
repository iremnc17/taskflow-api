const express = require("express");
const router = express.Router();
const taskController = require("../controllers/taskController");
const { validateCreateTask, validateUpdateTask } = require("../middlewares/validateTask");

router.get("/search", taskController.searchTasks);
router.get("/assignee/:assignee", taskController.getTasksByAssignee);

router.get("/", taskController.getAllTasks);
router.get("/:id", taskController.getTaskById);
router.post("/", validateCreateTask, taskController.createTask);
router.put("/:id", validateUpdateTask, taskController.updateTask);
router.patch("/:id", validateUpdateTask, taskController.updateTask);
router.delete("/:id", taskController.deleteTask);

module.exports = router;