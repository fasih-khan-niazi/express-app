// middleware/roleMiddleware.js
exports.authorize = (role) => {
  return (req, res, next) => {
    req.user = req.user || { role: "creator" }; // temporary
    if (req.user.role !== role) {
      return res.status(403).json({ message: "Access denied" });
    }
    next();
  };
};