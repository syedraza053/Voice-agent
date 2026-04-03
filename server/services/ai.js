/**
 * AI Service Module
 * Handles all AI-related functionality using Groq API (Free & Open Source)
 */

const Groq = require('groq-sdk');
const config = require('../config/constants');

// Destructure config values
const {
  GROQ_API_KEY,
  SYSTEM_PROMPT,
  CONVERSATION_CONTEXT_WINDOW,
  GROQ_MODEL,
  MAX_TOKENS,
  TEMPERATURE
} = config;

// Initialize Groq client
const groq = new Groq({
  apiKey: GROQ_API_KEY,
});

/**
 * Generate AI response using Groq Chat Completions API
 * @param {string} userMessage - The user's input message
 * @param {Array} conversationHistory - Array of previous messages for context
 * @returns {Promise<Object>} - Response object with AI text and metadata
 */
async function generateAIResponse(userMessage, conversationHistory = []) {
  try {
    // Validate API key
    if (!GROQ_API_KEY) {
      throw new Error('GROQ_API_KEY not configured. Please add it to your .env file.');
    }

    // Build messages array for API call
    const messages = [
      {
        role: 'system',
        content: SYSTEM_PROMPT || 'You are a helpful, friendly voice assistant. Keep your responses concise, natural, and conversational since they will be read aloud to the user. Aim for 1-3 sentences unless more detail is specifically requested.'
      }
    ];

    // Add conversation history (last N messages for context)
    const recentHistory = conversationHistory.slice(-(parseInt(CONVERSATION_CONTEXT_WINDOW) || 5));
    messages.push(...recentHistory);

    // Add current user message
    messages.push({
      role: 'user',
      content: userMessage
    });

    console.log(`🤖 Sending request to Groq (${GROQ_MODEL || 'llama-3.1-8b-instant'})...`);
    console.log(`📝 User message: "${userMessage}"`);

    // Call Groq API
    const completion = await groq.chat.completions.create({
      model: GROQ_MODEL || 'llama-3.1-8b-instant',
      messages: messages,
      max_tokens: parseInt(MAX_TOKENS) || 500,
      temperature: Number(TEMPERATURE) || 0.7,
    });

    // Extract response
    const aiResponse = completion.choices[0].message.content;
    const usage = completion.usage;

    console.log(`✅ AI Response: "${aiResponse}"`);
    console.log(`📊 Tokens used: ${usage.total_tokens} (prompt: ${usage.prompt_tokens}, completion: ${usage.completion_tokens})`);

    return {
      success: true,
      response: aiResponse,
      metadata: {
        model: completion.model,
        tokensUsed: usage.total_tokens,
        promptTokens: usage.prompt_tokens,
        completionTokens: usage.completion_tokens,
        finishReason: completion.choices[0].finish_reason,
      }
    };

  } catch (error) {
    console.error('❌ Groq API Error:', error);

    // Handle specific error types
    if (error.status === 401) {
      throw new Error('Invalid Groq API key. Please check your GROQ_API_KEY in .env file.');
    } else if (error.status === 429) {
      throw new Error('Groq API rate limit exceeded. Please try again later.');
    } else if (error.status === 500) {
      throw new Error('Groq service is experiencing issues. Please try again later.');
    } else if (error.code === 'ENOTFOUND' || error.code === 'ETIMEDOUT') {
      throw new Error('Network error. Please check your internet connection.');
    } else {
      throw new Error(error.message || 'Failed to generate AI response.');
    }
  }
}

/**
 * Generate streaming AI response (for future enhancement)
 * @param {string} userMessage - The user's input message
 * @param {Array} conversationHistory - Array of previous messages for context
 * @returns {AsyncGenerator} - Streaming response
 */
async function* generateStreamingResponse(userMessage, conversationHistory = []) {
  try {
    const messages = [
      { role: 'system', content: SYSTEM_PROMPT || 'You are a helpful, friendly voice assistant. Keep your responses concise, natural, and conversational since they will be read aloud to the user. Aim for 1-3 sentences unless more detail is specifically requested.' },
      ...conversationHistory.slice(-(parseInt(CONVERSATION_CONTEXT_WINDOW) || 5)),
      { role: 'user', content: userMessage }
    ];

    const stream = await groq.chat.completions.create({
      model: GROQ_MODEL || 'llama-3.1-8b-instant',
      messages: messages,
      max_tokens: parseInt(MAX_TOKENS) || 500,
      temperature: Number(TEMPERATURE) || 0.7,
      stream: true,
    });

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content || '';
      if (content) {
        yield content;
      }
    }
  } catch (error) {
    console.error('Streaming error:', error);
    throw error;
  }
}

/**
 * Check if Groq service is available
 * @returns {Promise<boolean>} - True if service is available
 */
/**
 * Check if Groq service is available
 * @returns {Promise<boolean>} - True if service is available
 */
async function checkAIServiceHealth() {
  try {
    if (!GROQ_API_KEY) {
      return false;
    }

    // Make a simple test call to verify API key is valid
    // Using a very small request to minimize token usage
    await groq.chat.completions.create({
      model: GROQ_MODEL || 'llama-3.1-8b-instant',
      messages: [{ role: 'user', content: 'ping' }],
      max_tokens: 1,
    });
    return true;
  } catch (error) {
    console.error('AI Service health check failed:', error.message);
    return false;
  }
}

module.exports = {
  generateAIResponse,
  generateStreamingResponse,
  checkAIServiceHealth,
};
