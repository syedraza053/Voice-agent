/**
 * Rate Limiting Middleware
 * Prevents API abuse and manages request throttling
 * Configuration is centralized in config/index.js
 */

const rateLimit = require('express-rate-limit');
const config = require('../config/constants');

// Destructure config values
const { RATE_LIMIT_CHAT_MAX, RATE_LIMIT_GENERAL_MAX } = config;

/**
 * Rate limiter for chat API endpoints
 * Limits: 30 requests per minute per IP (configurable)
 */
const chatRateLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: parseInt(RATE_LIMIT_CHAT_MAX) || 30,
  message: 'Too many chat requests. Please wait a moment before trying again.',
  standardHeaders: true,
  legacyHeaders: false,
  // Skip successful requests that don't consume API quota
  skipSuccessfulRequests: false,
  // Handler for when limit is exceeded
  handler: (req, res) => {
    console.warn(`⚠️ Rate limit exceeded for IP: ${req.ip}`);
    res.status(429).json({
      success: false,
      error: 'Too many chat requests. Please wait a moment before trying again.',
      retryAfter: Math.ceil(req.rateLimit.resetTime / 1000),
    });
  },
});

/**
 * Stricter rate limiter for authentication/sensitive endpoints
 * Limits: 5 requests per minute per IP (for future use)
 */
const strictRateLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 5, // Max 5 requests per minute
  message: {
    success: false,
    error: 'Too many attempts. Please try again later.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

/**
 * General API rate limiter
 * Default limit: 100 requests per minute per IP (configurable)
 */
const generalRateLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: parseInt(RATE_LIMIT_GENERAL_MAX) || 100,
  message: 'Too many requests. Please wait a moment before trying again.',
  standardHeaders: true,
  legacyHeaders: false,
});

module.exports = {
  chatRateLimiter,
  strictRateLimiter,
  generalRateLimiter,
};
