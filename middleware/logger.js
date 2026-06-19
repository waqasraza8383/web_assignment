/**
 * Request Logger Middleware
 * Logs each incoming request: method, endpoint, and date/time
 */
const requestLogger = (req, res, next) => {
  const method = req.method;
  const endpoint = req.originalUrl;
  const dateTime = new Date().toISOString();

  console.log(`[${dateTime}] ${method} ${endpoint}`);

  next();
};

module.exports = requestLogger;
