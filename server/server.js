/**
 * Voice Agent Server - Production Ready
 * Express server with Groq integration for AI-powered voice conversations (Free & Open Source)
 */

// Import required dependencies
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const helmet = require('helmet');

// Import configuration (centralized)
const config = require('./config/constants');

// Destructure config values
const {
  SERVER_PORT,
  CLIENT_URL,
  NODE_ENV,
  GROQ_MODEL,
  MAX_TOKENS,
  TEMPERATURE,
  GROQ_API_KEY
} = config;

// Import routes
const chatRoutes = require('./routes/chat');

// Import services
const { checkAIServiceHealth } = require('./services/ai');

// Import middleware
const { generalRateLimiter } = require('./middleware/rateLimit');

// Initialize Express app
const app = express();
const PORT = SERVER_PORT || 5000;
// Security middleware
app.use(helmet()); // Adds various HTTP headers for security

// CORS Configuration
app.use(cors({
  origin: CLIENT_URL || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// Body parsing middleware
app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '10mb' }));

// General rate limiting for all requests
app.use(generalRateLimiter);

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Health check endpoint
app.get('/api/health', async (req, res) => {
  const aiServiceHealthy = await checkAIServiceHealth();

  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: NODE_ENV || 'development',
    services: {
      api: 'healthy',
      ai: aiServiceHealthy ? 'healthy' : 'unavailable'
    },
    config: {
      model: GROQ_MODEL || 'llama-3.1-8b-instant',
      maxTokens: MAX_TOKENS || 500,
      temperature: TEMPERATURE || 0.7
    }
  });
});

// Mount chat routes
app.use('/api/chat', chatRoutes);

// Legacy endpoint for backward compatibility
app.post('/api/chat', (req, res, next) => {
  // This is now handled by the routes
  next();
});

// Legacy history endpoints for backward compatibility
app.get('/api/history/:sessionId', (req, res) => {
  // Redirect to new endpoint
  res.redirect(308, `/api/chat/history/${req.params.sessionId}`);
});

app.delete('/api/history/:sessionId', (req, res) => {
  // Redirect to new endpoint
  res.redirect(308, `/api/chat/history/${req.params.sessionId}`);
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found',
    path: req.path
  });
});

// Global error handling middleware
app.use((err, req, res, next) => {
  console.error('❌ Unhandled error:', err);
  
  res.status(err.status || 500).json({
    success: false,
    error: 'Internal server error',
    message: (NODE_ENV || 'development') === 'development' ? err.message : 'An error occurred'
  });
});

// Startup function
async function startServer() {
  try {
    // Check if Groq API key is configured
    if (!GROQ_API_KEY) {
      console.warn('\n⚠️  WARNING: GROQ_API_KEY not found in environment variables!');
      console.warn('⚠️  Please add your Groq API key to the .env file');
      console.warn('⚠️  Get a free API key from: https://console.groq.com/keys');
      console.warn('⚠️  The server will start but AI features will not work.\n');
    } else {
      console.log('✅ Groq API key detected');
      
      // Check AI service health
      const isHealthy = await checkAIServiceHealth();
      if (isHealthy) {
        console.log('✅ Groq service is accessible');
      } else {
        console.warn('⚠️  Groq service check failed - please verify your API key');
      }
    }

    // Start server
    app.listen(PORT, () => {
      console.log('\n' + '='.repeat(60));
      console.log('🚀 Voice Agent Server - Production Ready (Groq Free API)');
      console.log('='.repeat(60));
      console.log(`📡 Server running on: http://localhost:${PORT}`);
      console.log(`🌐 CORS enabled for: ${CLIENT_URL || 'http://localhost:3000'}`);
      console.log(`🤖 AI Model: ${GROQ_MODEL || 'llama-3.1-8b-instant'}`);
      console.log(`🔧 Environment: ${NODE_ENV || 'development'}`);
      console.log('='.repeat(60) + '\n');
      console.log('📋 Available endpoints:');
      console.log('   GET  /api/health - Health check');
      console.log('   POST /api/chat - Send message and get AI response');
      console.log('   GET  /api/chat/history/:sessionId - Get conversation history');
      console.log('   DELETE /api/chat/history/:sessionId - Clear history');
      console.log('   GET  /api/chat/sessions - Get active sessions');
      console.log('\n✨ Ready to accept requests!\n');
    });

  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

// Start the server
startServer();

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('\n⏹️  SIGTERM received, shutting down gracefully...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('\n⏹️  SIGINT received, shutting down gracefully...');
  process.exit(0);
});
