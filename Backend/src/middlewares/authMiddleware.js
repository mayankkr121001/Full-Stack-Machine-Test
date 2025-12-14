export const authMiddleware = (req, res, next) => {
  if (!req.cookies.token) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  next();
};
