module.exports = (Model) => {
  return async (req, res, next) => {
    try {
      if (!req.user) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const record = await Model.findById(req.params.id);
      if (!record) {
        return res.status(404).json({ message: "Record not found" });
      }

      // Admin can do anything
      if (req.user.role === "admin") {
        return next();
      }

      // Only creator allowed
      if (record.createdBy.toString() !== req.user.id) {
        return res.status(403).json({
          message: "Access denied. Only creator or admin allowed."
        });
      }

      next();
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };
};
