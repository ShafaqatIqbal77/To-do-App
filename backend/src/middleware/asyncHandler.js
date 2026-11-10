/**
 * Simple wrapper to catch errors in async route handlers and forward them to next()
 * @param {Function} fn - Async controller function
 * @returns {Function} Express middleware handler
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;
