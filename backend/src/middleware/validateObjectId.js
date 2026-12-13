module.exports = (resourceName) => (req, res, next, value) => {
  if (!/^[a-f\d]{24}$/i.test(value)) {
    return res.status(400).json({
      success: false,
      error: `Invalid ${resourceName} ID`,
    });
  }

  return next();
};
