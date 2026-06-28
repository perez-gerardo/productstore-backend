const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'marketplace_secret_2025';

exports.verifyToken = (req, res, next) => {
  const token = req.cookies?.auth_token || req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ success: false, message: 'Token requerido' });
  }
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ success: false, message: 'Token inválido o expirado' });
  }
};

exports.requireRole = (...roles) => (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ success: false, message: 'No autenticado' });
  }
  if (!roles.includes(req.user.rol)) {
    return res.status(403).json({ success: false, message: 'Acceso denegado: rol insuficiente' });
  }
  next();
};
