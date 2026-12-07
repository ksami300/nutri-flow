const notFound = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error);
};

const errorHandler = (err, req, res, next) => {
  const statusCode = err.type === "entity.too.large"
    ? 413
    : err.type === "entity.parse.failed"
      ? 400
      : res.statusCode === 200
        ? 500
        : res.statusCode;
  const message = err.type === "entity.too.large"
    ? "Request body exceeds the 250kb limit."
    : err.type === "entity.parse.failed"
      ? "Request body contains invalid JSON."
      : err.message || "Server error";

  res.status(statusCode).json({
    success: false,
    error: message,
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
};

module.exports = {
  notFound,
  errorHandler,
};