// middleware/auth.js
module.exports = function apiKeyAuth(req, res, next) {
  const header = req.headers['x-api-key'] || (req.headers.authorization && req.headers.authorization.split(' ')[1]);
  if (!header || header !== process.env.API_KEY) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
};
