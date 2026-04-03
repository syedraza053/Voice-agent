/**
 * Input Validation Middleware
 * Validates and sanitizes incoming request data
 */

/**
 * Validate chat message input
 */
function validateChatMessage(req, res, next) {
  const { message, sessionId } = req.body;

  // Validate message
  if (!message) {
    return res.status(400).json({
      success: false,
      error: 'Message is required'
    });
  }

  if (typeof message !== 'string') {
    return res.status(400).json({
      success: false,
      error: 'Message must be a string'
    });
  }

  // Check message length
  const trimmedMessage = message.trim();
  if (trimmedMessage.length === 0) {
    return res.status(400).json({
      success: false,
      error: 'Message cannot be empty'
    });
  }

  if (trimmedMessage.length > 1000) {
    return res.status(400).json({
      success: false,
      error: 'Message too long (max 1000 characters)'
    });
  }

  // Validate sessionId (optional)
  if (sessionId) {
    if (typeof sessionId !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'SessionId must be a string'
      });
    }

    if (sessionId.length > 100) {
      return res.status(400).json({
        success: false,
        error: 'SessionId too long (max 100 characters)'
      });
    }
  }

  // Sanitize and attach to request
  req.validatedData = {
    message: trimmedMessage,
    sessionId: sessionId || 'default'
  };

  next();
}

/**
 * Validate session ID parameter
 */
function validateSessionId(req, res, next) {
  const { sessionId } = req.params;

  if (!sessionId) {
    return res.status(400).json({
      success: false,
      error: 'SessionId is required'
    });
  }

  if (typeof sessionId !== 'string' || sessionId.length > 100) {
    return res.status(400).json({
      success: false,
      error: 'Invalid sessionId'
    });
  }

  next();
}

module.exports = {
  validateChatMessage,
  validateSessionId,
};
