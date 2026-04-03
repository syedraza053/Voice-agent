import axios from 'axios';

// API base URL - defaults to localhost:5000 if not set in environment
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

/**
 * Send a chat message to the backend API
 * @param {string} message - The user's message text
 * @param {string} sessionId - Session identifier for conversation context
 * @returns {Promise<Object>} - API response with assistant's reply
 */
export const sendChatMessage = async (message, sessionId = 'default') => {
  try {
    const response = await axios.post(`${API_URL}/api/chat`, {
      message,
      sessionId
    });
    
    return response.data;
  } catch (error) {
    console.error('Error sending chat message:', error);
    
    // Handle different error types
    if (error.response) {
      // Server responded with error status
      throw new Error(error.response.data.error || 'Server error occurred');
    } else if (error.request) {
      // Request made but no response received
      throw new Error('No response from server. Please check if the server is running.');
    } else {
      // Error setting up request
      throw new Error('Error sending request: ' + error.message);
    }
  }
};

/**
 * Get conversation history from the backend
 * @param {string} sessionId - Session identifier
 * @returns {Promise<Array>} - Array of conversation messages
 */
export const getConversationHistory = async (sessionId = 'default') => {
  try {
    const response = await axios.get(`${API_URL}/api/history/${sessionId}`);
    return response.data.history;
  } catch (error) {
    console.error('Error fetching conversation history:', error);
    return [];
  }
};

/**
 * Clear conversation history
 * @param {string} sessionId - Session identifier
 * @returns {Promise<Object>} - API response
 */
export const clearConversationHistory = async (sessionId = 'default') => {
  try {
    const response = await axios.delete(`${API_URL}/api/history/${sessionId}`);
    return response.data;
  } catch (error) {
    console.error('Error clearing conversation history:', error);
    throw error;
  }
};

/**
 * Check if the backend server is healthy
 * @returns {Promise<Object>} - Health status object
 */
export const checkServerHealth = async () => {
  try {
    const response = await axios.get(`${API_URL}/api/health`);
    return {
      isHealthy: response.data.status === 'ok',
      aiServiceHealthy: response.data.services?.ai === 'healthy',
      data: response.data
    };
  } catch (error) {
    console.error('Server health check failed:', error);
    return {
      isHealthy: false,
      aiServiceHealthy: false,
      data: null
    };
  }
};
