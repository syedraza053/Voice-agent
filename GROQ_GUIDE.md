# 🚀 Groq API Setup & Guide

## Why Groq? (Free & Open Source)

Your Voice Agent now uses **Groq** instead of OpenAI - here's why that's awesome:

| Feature | Groq | OpenAI |
|---------|------|--------|
| **Cost** | 💰 Completely FREE | $$$ Paid API (requires credit card) |
| **Models** | 🔓 Open Source (Mixtral, Llama, Gemma) | 🔐 Proprietary (GPT-4, GPT-3.5) |
| **Speed** | ⚡ Lightning fast (LPM inference) | 🐢 Slower response times |
| **Sign Up** | 📝 Simple (no credit card) | 💳 Requires payment method |
| **Quota** | 🎯 Very generous free tier | 📊 Limited free credits |

---

## Getting Started (3 Steps)

### 1️⃣ Create Groq Account

1. Visit [https://console.groq.com](https://console.groq.com)
2. Click "Sign Up" (top right)
3. Enter email and create password
4. Verify email address
5. ✅ Done! No credit card needed!

### 2️⃣ Get Your API Key

1. Go to [https://console.groq.com/keys](https://console.groq.com/keys)
2. Click "Create API Key"
3. Choose a name (e.g., "Voice Agent") 
4. Click "Generate Key"
5. **Copy the key** (starts with `gsk_`) - you won't see it again!
6. Paste it in your `.env` file:

```env
GROQ_API_KEY=gsk_your_key_here
```

### 3️⃣ Run Your App

```bash
# Terminal 1: Start Backend
cd server
npm start

# Terminal 2: Start Frontend  
cd client
npm start
```

Visit [http://localhost:3000](http://localhost:3000) and start talking! 🎤

---

## Available Models

Groq offers multiple **free, open-source models**:

### 🥇 Mixtral-8x7b-32768 (Recommended)
- **Best for**: General conversations, well-rounded
- **Speed**: Very fast
- **Quality**: High quality responses
- **Use case**: Default choice, perfect for voice agent

```env
GROQ_MODEL=mixtral-8x7b-32768
```

### 🥈 Llama-2-70b-4096
- **Best for**: Complex reasoning, code generation
- **Speed**: Fast
- **Quality**: Very high quality
- **Use case**: More advanced conversations

```env
GROQ_MODEL=llama2-70b-4096
```

### 🥉 Gemma-7b-it
- **Best for**: Fast responses, lightweight
- **Speed**: Ultra-fast
- **Quality**: Good for simple tasks
- **Use case**: Quick interactions

```env
GROQ_MODEL=gemma-7b-it
```

---

## Free Tier Limits

Groq's free tier is **very generous**:

- **Rate Limit**: 30 requests per minute
- **Tokens**: No daily/monthly limits published
- **Concurrent**: Multiple simultaneous requests allowed
- **Perfect for**: Development, testing, and moderate production use

👉 **This is more than enough for a voice agent!**

---

## Configuration

Edit `server/.env`:

```env
# Server
PORT=5000
NODE_ENV=development

# Groq API (FREE)
GROQ_API_KEY=gsk_your_key_here
GROQ_MODEL=mixtral-8x7b-32768  # or llama2-70b-4096, gemma-7b-it

# Response settings
MAX_TOKENS=500           # Max tokens in response
TEMPERATURE=0.7          # 0.0=focused, 1.0=creative

# System behavior
SYSTEM_PROMPT=You are a helpful voice assistant. Keep responses to 1-3 sentences.

# CORS
CLIENT_URL=http://localhost:3000
```

---

## Troubleshooting

### ❌ "Invalid API key"
- Check your API key is correct
- Make sure key starts with `gsk_`
- Don't use quotes around the key in .env

### ❌ "Rate limit exceeded"
- You've hit 30 requests/minute
- Wait a minute and try again
- Spread out your requests

### ❌ "Service unavailable"
- Groq infrastructure issue (rare)
- Try again in a few minutes
- Check [https://status.groq.com](https://status.groq.com)

### ✅ Solution: Add error handling
The app already handles these gracefully with user-friendly error messages!

---

## Performance Tips

1. **Keep responses short**: Set `MAX_TOKENS=500` for quick responses
2. **Use right model**: Mixtral is great for voice (default)
3. **Batch requests**: Send multiple at once to maximize efficiency
4. **Monitor usage**: Check console logs for token counts

---

## API Reference

### Check API Health
```bash
curl http://localhost:5000/api/health
```

### Send a Message
```bash
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello, how are you?", "sessionId": "session_123"}'
```

### Get History
```bash
curl http://localhost:5000/api/chat/history/session_123
```

---

## Resources

- **Groq Console**: [https://console.groq.com](https://console.groq.com)
- **API Keys**: [https://console.groq.com/keys](https://console.groq.com/keys)
- **Documentation**: [https://console.groq.com/docs](https://console.groq.com/docs)
- **Status Page**: [https://status.groq.com](https://status.groq.com)
- **Community**: [https://discord.gg/groq](https://discord.gg/groq)

---

## Next Steps

1. ✅ Create Groq account
2. ✅ Get API key
3. ✅ Add to `.env`
4. ✅ Run the app
5. 🎉 Start using your free AI voice agent!

**Questions?** Check the main [README.md](./README.md) or [SETUP.md](./SETUP.md)
