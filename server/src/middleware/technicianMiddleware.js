export function technicianMiddleware(req, res, next) {
  if (req.user && req.user.role === 'technician') {
    return next();
  }
  return res.status(403).json({ success: false, error: 'Technician access required', statusCode: 403 });
}
