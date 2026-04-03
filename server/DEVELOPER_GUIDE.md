# 🚀 Backend Developer Quick Reference

## Project Structure at a Glance

```
server/
├── config/index.js          ⚙️  Configuration (READ THIS FIRST)
├── controllers/chatController.js   Business logic
├── middleware/              HTTP layer (validation, rate-limit, etc.)
├── routes/chat.js           Endpoint definitions
├── services/ai.js           Groq API integration
├── server.js                Express app entry point
├── .env                     Secrets (DO NOT COMMIT)
├── .env.example             Configuration template
├── ARCHITECTURE.md          Detailed design docs
└── BACKEND_REFACTORING.md   What changed & why
```

---

## ⚙️ Configuration Management

### The Rule: ALL Configuration Comes from `config/index.js`

**✅ Correct**:
```javascript
const config = require('./config');
const apiKey = config.ai.apiKey;
```

**❌ Wrong**:
```javascript
const apiKey = process.env.GROQ_API_KEY;  // DON'T DO THIS
```

### Common Config Values

```javascript
config.server.port              // 5000
config.server.environment       // 'development' or 'production'
config.server.clientUrl         // 'http://localhost:3000'

config.ai.apiKey                // Groq API key
config.ai.model                 // 'llama-3.1-8b-instant'
config.ai.maxTokens             // 500
config.ai.temperature           // 0.7
config.ai.systemPrompt          // System behavior

config.rateLimiting.chatEndpointLimit.max        // 30 req/min
config.rateLimiting.generalLimit.max             // 100 req/min

config.conversation.historyLength      // 10 messages
config.conversation.contextWindow      // 5 messages sent to AI
```

---

## 📁 Adding New Files

### 1. New Endpoint
Create `routes/newFeature.js`:
```javascript
const express = require('express');
const router = express.Router();

router.post('/action', controller.handleAction);

module.exports = router;
```

In `server.js`:
```javascript
app.use('/api/newfeature', require('./routes/newFeature'));
```

### 2. New Service
Create `services/newService.js`:
```javascript
const config = require('../config');

async function doSomething() {
  const setting = config.myFeature.someSetting;
  // Use setting
}

module.exports = { doSomething };
```

### 3. New Middleware
Create `middleware/newMiddleware.js`:
```javascript
const config = require('../config');

const myMiddleware = (req, res, next) => {
  // Use config
  // Validate or process
  next();
};

module.exports = { myMiddleware };
```

---

## 🔧 Making Configuration Changes

### Task: Increase chat rate limit to 50 requests/minute

**Step 1**: Edit `.env`
```bash
RATE_LIMIT_CHAT_MAX=50
```

**Step 2**: Server auto-loads on restart
```bash
npm start
```

**Done!** No code changes needed.

---

## 📊 Environmental Configuration

### Development (.env)
```env
NODE_ENV=development
RATE_LIMIT_CHAT_MAX=1000      # Loose for testing
LOG_LEVEL=debug               # Verbose logging
MAX_TOKENS=1000               # Longer responses
```

### Production (.env)
```env
NODE_ENV=production
RATE_LIMIT_CHAT_MAX=30        # Strict
LOG_LEVEL=error               # Only errors
MAX_TOKENS=500                # Optimized
```

---

## 🎯 Common Tasks

### Change AI Model
```env
GROQ_MODEL=gemma-7b-it        # Use different model
```

### Adjust Response Length
```env
MAX_TOKENS=300                # Shorter responses
TEMPERATURE=0.3               # More focused answers
```

### Enable Debug Logging
```env
LOG_LEVEL=debug               # Verbose output
```

### Adjust Rate Limits
```env
RATE_LIMIT_CHAT_MAX=50        # Chat endpoint
RATE_LIMIT_GENERAL_MAX=200    # All other endpoints
```

---

## 🧪 Testing & Debugging

### Access Config in Tests
```javascript
const config = require('../config');

test('uses correct model', () => {
  expect(config.ai.model).toBe('llama-3.1-8b-instant');
});
```

### Mock Config in Tests
```javascript
jest.mock('../config', () => ({
  ai: { apiKey: 'test-key' },
  server: { port: 9999 }
}));
```

### Log Config (Masks Secrets)
```javascript
config.logConfig();  // Safe to log - masks API keys
```

---

## 🚨 Error Scenarios

### Groq API Key Missing
**Error**: "GROQ_API_KEY not configured"  
**Fix**: Add to `.env`:
```env
GROQ_API_KEY=gsk_your_key_here
```

### Model Not Available
**Error**: "The model `xxx` has been decommissioned"  
**Fix**: Update `.env`:
```env
GROQ_MODEL=llama-3.1-8b-instant
```

### Rate Limit Errors
**Error**: 429 Too Many Requests  
**Fix**: Adjust in `.env` or wait for rate limit window

---

## 💡 Code Patterns

### Accessing Config
```javascript
// Option 1: Destructure
const { port, environment } = config.server;

// Option 2: Direct access
const port = config.server.port;

// Option 3: Safe access with default
const port = config.getConfig('server.port', 5000);
```

### Using Config in Integration
```javascript
const config = require('./config');
const Groq = require('groq-sdk');

const groq = new Groq({ apiKey: config.ai.apiKey });

const response = await groq.chat.completions.create({
  model: config.ai.model,
  messages: [...],
  max_tokens: config.ai.maxTokens,
  temperature: config.ai.temperature,
});
```

---

## 📚 Where to Find Things

| Question | Answer |
|----------|--------|
| "How does config work?" | → `config/index.js` |
| "What's the architecture?" | → `ARCHITECTURE.md` |
| "What changed?" | → `BACKEND_REFACTORING.md` |
| "How do I configure X?" | → `.env.example` |
| "How does Groq integrate?" | → `services/ai.js` |
| "How do routes work?" | → `routes/chat.js` |

---

## ✅ Developer Checklist

- [ ] Read `ARCHITECTURE.md` for design overview
- [ ] Understand config flow in `config/index.js`
- [ ] Use `config` object, never `process.env` directly
- [ ] Add new settings to `.env.example`
- [ ] Test configuration changes locally first
- [ ] Never commit actual `.env` file
- [ ] Keep `.env.example` updated with all options
- [ ] Document new features in comments

---

## 🎓 Key Principles

1. **Single Source of Truth** - All config in `config/index.js`
2. **Environment Separation** - Secrets in `.env`, defaults in config
3. **Dependency Flow** - Config passed down, never requested from modules
4. **Validation** - Config validates on startup, fails fast
5. **Separation of Concerns** - Each layer has one job

---

Your backend is now **professional, maintainable, and enterprise-ready**! 🚀

Questions? Check the documentation files or the code comments. Good luck! 👨‍💻
