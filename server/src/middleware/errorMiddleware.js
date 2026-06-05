export const errorHandler = (err, _req, res, _next) => {
  const status = err.statusCode || (res.statusCode !== 200 ? res.statusCode : 500);
  res.status(status).json({ success: false, error: err.message, statusCode: status });
};
