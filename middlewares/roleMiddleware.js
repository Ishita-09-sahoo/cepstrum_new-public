function checkRole(requiredRole) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }
    if (req.user.role !== requiredRole) {
      return res.status(403).json({ 
        message: 'Access denied',
        required: requiredRole,
        current: req.user.role 
      });
    }
    
    next();
  };
}

function checkRepresentativeAccess(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ message: 'Authentication required' });
  }
  if (req.user.role !== 'acad_rep' && req.user.role !== 'admin') {
    return res.status(403).json({ 
      message: 'Access denied - Representative or Admin role required',
      current: req.user.role 
    });
  }
  
  next();
}

module.exports = { checkRole, checkRepresentativeAccess };