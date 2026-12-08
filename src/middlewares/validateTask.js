const ALLOWED_STATUSES = ["pending", "in-progress", "completed"];
const ALLOWED_PRIORITIES = ["low", "medium", "high"];

const validateCreateTask = (req, res, next) => {
  const { title, description, priority, assignee, status } = req.body;
  const errors = [];

  if (typeof title !== "string" || title.trim().length < 3) {
    errors.push("title alani zorunlu bir metin olmali ve en az 3 karakter icermelidir.");
  }

  if (typeof description !== "string" || description.trim().length < 5) {
    errors.push("description alani zorunlu bir metin olmali ve en az 5 karakter icermelidir.");
  }

  if (typeof priority !== "string" || !ALLOWED_PRIORITIES.includes(priority.trim().toLowerCase())) {
    errors.push("priority alani 'low', 'medium' veya 'high' degerlerinden biri olmalidir.");
  }

  if (typeof assignee !== "string" || assignee.trim().length < 2) {
    errors.push("assignee alani zorunlu bir metin olmali ve en az 2 karakter icermelidir.");
  }

  if (status !== undefined) {
    if (typeof status !== "string" || !ALLOWED_STATUSES.includes(status.trim().toLowerCase())) {
      errors.push("status alani 'pending', 'in-progress' veya 'completed' degerlerinden biri olmalidir.");
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Girdi dogrulama basarisiz oldu.",
      errors
    });
  }

  req.body.title = title.trim();
  req.body.description = description.trim();
  req.body.priority = priority.trim().toLowerCase();
  req.body.assignee = assignee.trim();
  if (typeof req.body.projectName === "string" && req.body.projectName.trim().length > 0) {
    req.body.projectName = req.body.projectName.trim();
  }
  if (status !== undefined) {
    req.body.status = status.trim().toLowerCase();
  }

  return next();
};

const validateUpdateTask = (req, res, next) => {
  const { title, description, priority, assignee, status, projectName } = req.body;
  const errors = [];

  const hasAnyField = [title, description, priority, assignee, status, projectName].some(
    (value) => value !== undefined
  );

  if (!hasAnyField) {
    return res.status(400).json({
      success: false,
      message: "Guncelleme icin en az bir gecerli alan gondermelisiniz.",
      errors: ["Guncellenecek alan bulunamadi."]
    });
  }

  if (title !== undefined && (typeof title !== "string" || title.trim().length < 3)) {
    errors.push("title alani metin olmali ve en az 3 karakter icermelidir.");
  }

  if (description !== undefined && (typeof description !== "string" || description.trim().length < 5)) {
    errors.push("description alani metin olmali ve en az 5 karakter icermelidir.");
  }

  if (priority !== undefined && (typeof priority !== "string" || !ALLOWED_PRIORITIES.includes(priority.trim().toLowerCase()))) {
    errors.push("priority alani 'low', 'medium' veya 'high' degerlerinden biri olmalidir.");
  }

  if (assignee !== undefined && (typeof assignee !== "string" || assignee.trim().length < 2)) {
    errors.push("assignee alani metin olmali ve en az 2 karakter icermelidir.");
  }

  if (status !== undefined && (typeof status !== "string" || !ALLOWED_STATUSES.includes(status.trim().toLowerCase()))) {
    errors.push("status alani 'pending', 'in-progress' veya 'completed' degerlerinden biri olmalidir.");
  }

  if (projectName !== undefined && (typeof projectName !== "string" || projectName.trim().length < 2)) {
    errors.push("projectName alani metin olmali ve en az 2 karakter icermelidir.");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Guncelleme dogrulama basarisiz oldu.",
      errors
    });
  }

  if (title !== undefined) req.body.title = title.trim();
  if (description !== undefined) req.body.description = description.trim();
  if (priority !== undefined) req.body.priority = priority.trim().toLowerCase();
  if (assignee !== undefined) req.body.assignee = assignee.trim();
  if (status !== undefined) req.body.status = status.trim().toLowerCase();
  if (projectName !== undefined) req.body.projectName = projectName.trim();

  return next();
};

module.exports = {
  validateCreateTask,
  validateUpdateTask
};