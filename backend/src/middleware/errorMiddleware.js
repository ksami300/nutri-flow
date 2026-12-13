const notFound = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error);
};

const errorHandler = (err, req, res, next) => {
  const knownErrors = {
    "entity.too.large": {
      statusCode: 413,
      message: "Request body exceeds the 250kb limit.",
    },
    "entity.parse.failed": {
      statusCode: 400,
      message: "Request body contains invalid JSON.",
    },
  };
  const knownError = knownErrors[err.type];
  const isMongooseValidationError = err.name === "ValidationError";
  const isMongooseCastError = err.name === "CastError";
  const isDuplicateKeyError = err.code === 11000;
  const providedStatus = err.statusCode || err.status;
  const statusCode = knownError?.statusCode
    || (isMongooseValidationError || isMongooseCastError ? 400 : 0)
    || (isDuplicateKeyError ? 409 : 0)
    || (Number.isInteger(providedStatus) && providedStatus >= 400 && providedStatus <= 599 ? providedStatus : 0)
    || (res.statusCode === 200 ? 500 : res.statusCode);
  const message = knownError?.message
    || (isMongooseValidationError && "Request validation failed.")
    || (isMongooseCastError && "Invalid request value.")
    || (isDuplicateKeyError && "A record with these details already exists.")
    || err.message
    || "Server error";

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