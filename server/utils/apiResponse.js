/**
 * Helper to construct standard API responses across the server controllers
 */
const sendResponse = (res, statusCode, success, message, data = null, extra = {}) => {
  return res.status(statusCode).json({
    success,
    message,
    data,
    timestamp: new Date().toISOString(),
    ...extra
  })
}

const sendSuccess = (res, data = null, message = 'Success', statusCode = 200, extra = {}) => {
  return sendResponse(res, statusCode, true, message, data, extra)
}

const sendError = (res, message = 'Server Error', statusCode = 500, error = null) => {
  const extra = process.env.NODE_ENV === 'development' && error?.message
    ? { error: error.message }
    : {}
  return sendResponse(res, statusCode, false, message, null, extra)
}

module.exports = { sendResponse, sendSuccess, sendError }
