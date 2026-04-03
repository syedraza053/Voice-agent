# Voice Agent - Quick Start Guide

## 🚀 Quick Setup (5 minutes)

### Step 1: Get Free Groq API Key (2 minutes)

1. Go to [https://console.groq.com](https://console.groq.com)
2. Sign up (free, no credit card needed!)
3. Go to [https://console.groq.com/keys](https://console.groq.com/keys)
4. Click "Create New API Key"
5. Copy the key (starts with `gsk_...`)

**✅ FREE**: No billing setup required! Completely free with generous usage limits.

---

### Step 2: Install Dependencies (2 minutes)

Open two terminal windows:

**Terminal 1 - Backend:**
```bash
cd "d:\Altegon\Learning\voice agent\server"
npm install
```

**Terminal 2 - Frontend:**
```bash
cd "d:\Altegon\Learning\voice agent\client"
npm install
```

---

### Step 3: Add Your Groq API Key (1 minute)

Edit `server\.env`:

```bash
notepad "d:\Altegon\Learning\voice agent\server\.env"
```

Replace `your-groq-api-key-here` with your actual API key:

```env
GROQ_API_KEY=gsk_your-actual-key-goes-here-xxxxxxxxxx
```

Save and close (Ctrl+S, Alt+F4)

---

### Step 4: Start the Servers (1 minute)

**Terminal 1 - Start Backend:**
```bash
cd "d:\Altegon\Learning\voice agent\server"
npm start
```

You should see:
```
✅ OpenAI API key detected
✅ OpenAI service is accessible
🚀 Voice Agent Server - Production Ready
📡 Server running on: http://localhost:5000
```

**Terminal 2 - Start Frontend:**
```bash
cd "d:\Altegon\Learning\voice agent\client"
npm start
```

Browser opens automatically at http://localhost:3000

---

### Step 5: Test It! (1 minute)

1. Click **"Allow"** for microphone permission
2. Check status indicators are all green:
   - 🟢 Server Online
   - 🟢 AI Ready
   - 🟢 Browser Supported
3. Click **"Start Recording"** button
4. Say: **"Hello, who are you?"**
5. Click **"Stop Recording"**
6. Watch the magic! ✨
   - See "Thinking..." indicator
   - Get AI response
   - Hear it speak automatically!

---

## 🎯 Quick Tests

Try these to see real AI in action:

**General Chat:**
- "Tell me a fascinating fact about space"
- "What's the capital of France?"
- "Can you explain quantum computing simply?"

**Creative:**
- "Write me a haiku about programming"
- "Tell me a quick joke"

**Follow-up Questions:**
- "Tell me about Einstein"
- Then: "What was his most famous discovery?"
- (AI remembers context!)

---

## ⚠️ Troubleshooting

**Red "AI Not Configured" badge?**
```bash
# Check if API key is set correctly in server\.env
notepad "d:\Altegon\Learning\voice agent\server\.env"
# Make sure OPENAI_API_KEY=sk-proj-... (your actual key)
# Restart backend server (Ctrl+C then npm start)
```

**"OpenAI service check failed"?**
- Verify API key is valid (check for typos)
- Ensure billing is set up on OpenAI platform
- Check internet connection

**Backend won't start?**
- Port 5000 in use? Change `PORT=5001` in `server\.env`
- Missing dependencies? Run `npm install` in server directory

**Frontend won't start?**
- Port 3000 in use? Close other React apps
- Missing dependencies? Run `npm install` in client directory

**Microphone not working?**
- Must use Chrome, Edge, or Safari (NOT Firefox)
- Check browser address bar for microphone permission
- Check system microphone settings

---

## 💰 Cost Tracking

Monitor your OpenAI usage:
- Dashboard: [https://platform.openai.com/usage](https://platform.openai.com/usage)
- Average conversation: 200-500 tokens (~$0.00003 with GPT-4o-mini)
- Set spending limits in billing settings

---

## 🛑 Stopping the App

Press `Ctrl + C` in both terminal windows

---

## 📚 Next Steps

- **Customize AI**: Edit `SYSTEM_PROMPT` in `server\.env` to change personality
- **Change Model**: Use `gpt-4o` for better quality (higher cost)
- **Full Docs**: See [README.md](README.md) for all features
- **Setup Guide**: See [SETUP.md](SETUP.md) for detailed configuration

---

Enjoy your AI Voice Agent! 🎙️✨

**Pro Tip**: Say "Remember that my name is [your name]" and the AI will remember it for the rest of the conversation!
