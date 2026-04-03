/**
 * Chat Controller
 * Handles chat-related business logic
 */

const { generateAIResponse } = require('../services/ai');

// In-memory conversation storage (replace with database in production)
const conversationStore = new Map();

/**
 * Handle chat message request
 */
async function handleChatMessage(req, res) {
  try {
    // Get validated data from middleware
    const { message, sessionId } = req.validatedData;

    console.log(`\n📨 [${sessionId}] New message received`);
    console.log(`👤 User: ${message}`);

    // Get or initialize conversation history
    if (!conversationStore.has(sessionId)) {
      conversationStore.set(sessionId, []);
    }
    const conversationHistory = conversationStore.get(sessionId);

    // Add user message to history
    const userMessage = {
      role: 'user',
      content: message
    };
    conversationHistory.push(userMessage);

    // Generate AI response using OpenAI
    const aiResult = await generateAIResponse(message, conversationHistory);

    if (!aiResult.success) {
      throw new Error('Failed to generate AI response');
    }

    // Add assistant response to history
    const assistantMessage = {
      role: 'assistant',
      content: aiResult.response
    };
    conversationHistory.push(assistantMessage);

    // Keep only last 10 messages (5 exchanges) to manage memory
    if (conversationHistory.length > 10) {
      conversationStore.set(sessionId, conversationHistory.slice(-10));
    }

    console.log(`🤖 Assistant: ${aiResult.response}`);
    console.log(`📊 Tokens: ${aiResult.metadata.tokensUsed}\n`);

    // Send response
    res.json({
      success: true,
      response: aiResult.response,
      sessionId: sessionId,
      timestamp: new Date().toISOString(),
      metadata: {
        model: aiResult.metadata.model,
        tokensUsed: aiResult.metadata.tokensUsed,
      }
    });

  } catch (error) {
    console.error('❌ Chat error:', error);

    // Determine appropriate status code
    let statusCode = 500;
    let errorMessage = error.message;

    if (error.message.includes('API key')) {
      statusCode = 503; // Service Unavailable
      errorMessage = 'AI service is not properly configured. Please contact support.';
    } else if (error.message.includes('rate limit')) {
      statusCode = 429; // Too Many Requests
    } else if (error.message.includes('Network error')) {
      statusCode = 503; // Service Unavailable
    }

    res.status(statusCode).json({
      success: false,
      error: errorMessage,
      timestamp: new Date().toISOString()
    });
  }
}

/**
 * Get conversation history for a session
 */
function getConversationHistory(req, res) {
  try {
    const { sessionId } = req.params;
    const history = conversationStore.get(sessionId) || [];

    res.json({
      success: true,
      sessionId: sessionId,
      history: history,
      messageCount: history.length
    });
  } catch (error) {
    console.error('Error fetching history:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch conversation history'
    });
  }
}

/**
 * Clear conversation history for a session
 */
function clearConversationHistory(req, res) {
  try {
    const { sessionId } = req.params;
    conversationStore.delete(sessionId);

    console.log(`🗑️ Cleared history for session: ${sessionId}`);

    res.json({
      success: true,
      message: 'Conversation history cleared',
      sessionId: sessionId
    });
  } catch (error) {
    console.error('Error clearing history:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to clear conversation history'
    });
  }
}

/**
 * Get active sessions count
 */
function getActiveSessions(req, res) {
  res.json({
    success: true,
    activeSessionsCount: conversationStore.size,
    sessions: Array.from(conversationStore.keys())
  });
}

module.exports = {
  handleChatMessage,
  getConversationHistory,
  clearConversationHistory,
  getActiveSessions,
};
