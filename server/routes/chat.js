/**
 * Chat Routes
 * Defines all chat-related API endpoints
 */

const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');
const { validateChatMessage, validateSessionId } = require('../middleware/validation');
const { chatRateLimiter } = require('../middleware/rateLimit');

/**
 * POST /api/chat
 * Send a message and get AI response
 */
router.post(
  '/',
  chatRateLimiter,
  validateChatMessage,
  chatController.handleChatMessage
);

/**
 * GET /api/chat/history/:sessionId
 * Get conversation history for a session
 */
router.get(
  '/history/:sessionId',
  validateSessionId,
  chatController.getConversationHistory
);

/**
 * DELETE /api/chat/history/:sessionId
 * Clear conversation history for a session
 */
router.delete(
  '/history/:sessionId',
  validateSessionId,
  chatController.clearConversationHistory
);

/**
 * GET /api/chat/sessions
 * Get active sessions (admin/debug endpoint)
 */
router.get(
  '/sessions',
  chatController.getActiveSessions
);

module.exports = router;
