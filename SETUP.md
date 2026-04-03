# 🚀 Production Voice Agent - Setup Guide

## Prerequisites

Before you begin, ensure you have:
- ✅ Node.js (v14 or higher) installed
- ✅ npm or yarn package manager
- ✅ A free Groq API account (completely free and open source)
- ✅ Modern web browser (Chrome, Edge, or Safari)

---

## 📋 Step-by-Step Setup

### Step 1: Get Your Groq API Key (FREE)

1. **Visit Groq Console**: Go to [https://console.groq.com](https://console.groq.com)
2. **Sign Up/Login**: Create a free account (no credit card needed!)
3. **Navigate to API Keys**: Go to [https://console.groq.com/keys](https://console.groq.com/keys)
4. **Create New API Key**: 
   - Click "Create New API Key" button
   - Give it a name (e.g., "Voice Agent")
   - Copy the key immediately (you won't see it again!)
5. **No Billing Required**: Groq is completely free for developers!

**✅ FEATURES**: 
- Completely free - no credit card needed
- Open source models (Mixtral, Llama 2, Gemma)
- Fast inference speeds
- Generous free tier limits
- Perfect for development and production

**⚠️ IMPORTANT**: Never commit your API key to version control or share it publicly!

---

### Step 2: Install Backend Dependencies

```powershell
# Navigate to server directory
cd "d:\Altegon\Learning\voice agent\server"

# Install dependencies
npm install
```

This will install:
- `express` - Web framework
- `groq-sdk` - Official Groq SDK (Free & Open Source)
- `cors` - Cross-origin resource sharing
- `dotenv` - Environment variable management
- `express-rate-limit` - Rate limiting
- `helmet` - Security headers
- `body-parser` - Request parsing

---

### Step 3: Configure Backend Environment

1. **Edit the `.env` file** in the `server` directory:

```powershell
# Open .env file in notepad
notepad "d:\Altegon\Learning\voice agent\server\.env"
```

2. **Replace the placeholder with your actual Groq API key**:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Groq API Configuration (FREE & Open Source)
# Get your free API key from: https://console.groq.com/keys
GROQ_API_KEY=gsk-your-actual-groq-api-key-goes-here

# Groq Model Settings
# Available models: mixtral-8x7b-32768, gemma-7b-it, llama2-70b-4096
GROQ_MODEL=mixtral-8x7b-32768
MAX_TOKENS=500
TEMPERATURE=0.7
SYSTEM_PROMPT=You are a helpful, friendly voice assistant. Keep your responses concise, natural, and conversational since they will be read aloud to the user. Aim for 1-3 sentences unless more detail is specifically requested.

# CORS Configuration
CLIENT_URL=http://localhost:3000
```

3. **Save the file** (Ctrl+S)

**Model Options (all free):**
- `mixtral-8x7b-32768` - Most capable open source model (recommended)
- `llama2-70b-4096` - Large language model
- `gemma-7b-it` - Fast, instruction-tuned model

---

### Step 4: Install Frontend Dependencies

```powershell
# Navigate to client directory
cd "d:\Altegon\Learning\voice agent\client"

# Install dependencies
npm install
```

---

### Step 5: Start the Backend Server

```powershell
# In server directory
cd "d:\Altegon\Learning\voice agent\server"

# Start the server
npm start
```

**Expected Output:**
```
✅ OpenAI API key detected
✅ OpenAI service is accessible
============================================================
🚀 Voice Agent Server - Production Ready
============================================================
📡 Server running on: http://localhost:5000
🌐 CORS enabled for: http://localhost:3000
🤖 AI Model: gpt-4o-mini
🔧 Environment: development
============================================================

📋 Available endpoints:
   GET  /api/health - Health check
   POST /api/chat - Send message and get AI response
   GET  /api/chat/history/:sessionId - Get conversation history
   DELETE /api/chat/history/:sessionId - Clear history
   GET  /api/chat/sessions - Get active sessions

✨ Ready to accept requests!
```

**Troubleshooting:**
- ⚠️ If you see "OPENAI_API_KEY not found" - check your `.env` file
- ⚠️ If you see "OpenAI service check failed" - verify your API key is valid
- ⚠️ If port 5000 is in use - change `PORT` in `.env` file

---

### Step 6: Start the Frontend (New Terminal)

```powershell
# In a NEW terminal, navigate to client directory
cd "d:\Altegon\Learning\voice agent\client"

# Start the React app
npm start
```

**Expected Output:**
```
Compiled successfully!

You can now view voice-agent-client in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000

Note that the development build is not optimized.
To create a production build, use npm run build.
```

The browser should automatically open to `http://localhost:3000`

---

### Step 7: Test the Application

1. **Grant Microphone Permission**: When prompted by the browser, click "Allow"
2. **Check Status Indicators**:
   - 🟢 Server Online
   - 🟢 AI Ready
   - 🟢 Browser Supported
3. **Test Voice Interaction**:
   - Click "Start Recording"
   - Say: "Hello, who are you?"
   - Click "Stop Recording"
   - Wait for AI response (you'll see "Thinking..." then "Speaking...")
   - Listen to the AI's voice response!

**First Test Messages:**
- "Hello, how are you?"
- "Tell me a fun fact about space"
- "What can you help me with?"
- "What's the weather like today?"

---

## 🎯 Usage Tips

### Recording Best Practices
- Speak clearly and at normal pace
- Minimize background noise
- Wait for "Listening..." indicator before speaking
- Click "Stop Recording" when done speaking

### AI Response Quality
- Be specific in your requests
- Ask follow-up questions for details
- The AI remembers last 5 messages for context

### Cost Management
- **GPT-4o-mini** is very affordable (~$0.15 per 1M tokens)
- Average conversation: ~200-500 tokens
- Monitor usage at: [https://platform.openai.com/usage](https://platform.openai.com/usage)
- Set usage limits in OpenAI dashboard

---

## 🛑 Stopping the Application

1. **Stop Frontend**: Press `Ctrl + C` in the client terminal
2. **Stop Backend**: Press `Ctrl + C` in the server terminal

---

## 🔧 Configuration Options

### Adjust AI Behavior

Edit `server/.env`:

```env
# More creative responses (0.0 = deterministic, 2.0 = very creative)
TEMPERATURE=0.9

# Longer responses
MAX_TOKENS=1000

# Different personality
SYSTEM_PROMPT=You are a witty, enthusiastic voice assistant who loves science and technology.
```

### Change AI Model

```env
# Use GPT-4 for better quality (higher cost)
OPENAI_MODEL=gpt-4o

# Or use GPT-3.5 for faster/cheaper responses
OPENAI_MODEL=gpt-3.5-turbo
```

---

## 📊 Monitoring & Debugging

### Check Server Health
Visit: `http://localhost:5000/api/health`

Response shows:
- Server status
- AI service status
- Current configuration
- Uptime

### View Logs
- **Backend logs**: Check the server terminal for detailed request/response logs
- **Frontend logs**: Open browser DevTools (F12) → Console tab

### Common Issues

**"AI service is not configured"**
- Solution: Add valid OpenAI API key to `server/.env`

**"Too many requests"**
- Solution: Rate limit hit (30 requests/minute). Wait a moment.

**"Browser not supported"**
- Solution: Use Chrome, Edge, or Safari (not Firefox)

**No sound output**
- Solution: Check browser/system volume, ensure speakers/headphones connected

---

## 🔒 Security Notes

- ✅ Never commit `.env` file to Git
- ✅ API key is server-side only (not exposed to frontend)
- ✅ Rate limiting enabled (30 requests/minute)
- ✅ Input validation on all endpoints
- ✅ CORS restricted to localhost:3000
- ✅ Helmet.js security headers enabled

---

## 🚀 Next Steps

1. **Customize the AI Personality**: Edit `SYSTEM_PROMPT` in `.env`
2. **Add More Features**: See [DEVELOPMENT.md](DEVELOPMENT.md) for extension ideas
3. **Deploy to Production**: See deployment section in [README.md](README.md)
4. **Monitor Costs**: Set up billing alerts in OpenAI dashboard

---

## 📞 Need Help?

- **OpenAI API Issues**: [OpenAI Support](https://help.openai.com/)
- **Application Issues**: Check browser console and server logs
- **Voice Issues**: Ensure using Chrome/Edge/Safari with microphone permissions

---

**Congratulations! 🎉 Your production-ready AI voice agent is now running!**

Enjoy conversing with your AI assistant! 🎙️✨
