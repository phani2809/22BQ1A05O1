const fetch = require('node-fetch');

const logEvent = async (stack, level, pkg, message) => {
  try {
    await fetch('http://20.244.56.144/evaluation-service/logs', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ stack, level, package: pkg, message }),
    });
  } catch (e) {
    console.error('Logging failed', e);
  }
};

const loggingMiddleware = (req, res, next) => {
  req.logEvent = logEvent;
  next();
};

module.exports = loggingMiddleware;
