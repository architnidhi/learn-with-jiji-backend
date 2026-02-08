const authMiddleware = (req, res, next) => {
  // Mock authentication for demo
  req.user = {
    id: req.body.userId || 'demo-user-' + Math.random().toString(36).substr(2, 9),
    email: 'demo@learnjiji.com',
    role: 'learner'
  };
  next();
};

module.exports = authMiddleware;
