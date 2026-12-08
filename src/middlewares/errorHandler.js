const notFoundHandler = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Istenen kaynak bulunamadi: ${req.method} ${req.originalUrl}`
  });
};

const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || "Sunucu icinde beklenmeyen bir hata olustu."
  });
};

module.exports = {
  notFoundHandler,
  errorHandler
};