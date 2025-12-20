const errorMiddleware = (error, req, res, next) => {
  return res
    .status(error.status || 500)
    .json({ success: false, message: error.message || "Server error" });
};

module.exports = errorMiddleware;
