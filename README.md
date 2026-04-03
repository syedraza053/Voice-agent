# 🎙️ Production Voice Agent with Groq (Free & Open Source)

A production-ready, full-stack AI voice assistant powered by Groq's free API with open-source LLMs. Speak naturally and get intelligent, context-aware responses with real-time speech recognition and text-to-speech capabilities. **Completely free, no credit card required!**

## ✨ Features

### Voice & AI Features
- 🎤 **Real-time Voice Recognition**: Speech-to-text using Web Speech API
- 🔊 **Natural Text-to-Speech**: Automatic audio responses using Speech Synthesis API
- 🤖 **Groq API Integration**: Real AI responses using Mixtral-8x7b, Llama 2, or Gemma (all free)
- 💬 **Contextual Conversations**: Maintains conversation history for intelligent follow-ups
- 🌊 **Streaming Ready**: Infrastructure for streaming AI responses (future enhancement)
- **💰 No Costs**: Completely free, no API key payment needed

### Production Features
- 🏗️ **Modular Architecture**: Clean separation of concerns (routes, controllers, services)
- 🛡️ **Security**: Rate limiting, input validation, Helmet.js security headers
- ⚡ **Performance**: Optimized API calls, conversation memory management
- 📊 **Monitoring**: Health checks, detailed logging, AI usage tracking
- 🔄 **Session Management**: Persistent conversation context per user
- ⚠️ **Error Handling**: Graceful error management with user-friendly messages

### User Experience
- 📝 **Live Status Indicators**: Real-time feedback (Listening → Thinking → Speaking)
- 🎨 **Modern UI**: Beautiful, responsive design with smooth animations
- 📱 **Cross-browser Support**: Works on desktop Chrome, Edge, and Safari
- 🔄 **Auto-speak**: Optional automatic playback of AI responses
- 📜 **Conversation History**: Review and track past interactions

## 🏗️ Project Structure

```
voice agent/
├── client/                          # React Frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── VoiceAgent.js       # Main voice UI component
│   │   │   └── VoiceAgent.css      # Styles
│   │   ├── services/
│   │   │   └── api.js              # API service layer
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   └── .env
│
└── server/                          # Node.js Backend
    ├── controllers/
    │   └── chatController.js       # Chat business logic
    ├── middleware/
    │   ├── validation.js           # Input validation
    │   └── rateLimit.js            # Rate limiting
    ├── routes/
    │ Quick Start

**📖 For detailed setup instructions, see [SETUP.md](SETUP.md)**

### Prerequisites

- Node.js (v14+)
- OpenAI API account and API key
- Modern web browser (Chrome, Edge, or Safari)

### Installation

1. **Get OpenAI API Key**: Visit [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)

2. **Install Backend Dependencies**:
   ```bash
   cd server
   npm install
   ```

3. **Configure Environment**: Edit `server/.env` and add your API key:
   ```env
   OPENAI_API_KEY=sk-your-actual-api-key-here
   ```

4. **Install Frontend Dependencies**:
   ```bash
   cd ../client
   npm install
   ```

### Running the Application

**Terminal 1 - Backend:**
```bash
cd server
npm start
```
✅ Backend runs on http://localhost:5000

**Terminal 2 - Frontend:**
```bash
cd client
npm start
```
✅ Frontend opens automatically at http://localhost:3000

### First Test

1. Allow microphone access
2. Click "Start Recording"
3. Say: "Hello, who are you?"
4. Click "Stop Recording"
5. Listen to AI's response! 🎉
5. **Stop Recording**: Click "Stop Recording" when done
6. **Get Response**: The AI will process your speech and respond both visually and audibly

### Features Guide

- **Auto-speak Toggle**: Enable/disable automatic audio responses
- **Clear History**: Remove all conversation history
- **Manual Playback**: Use speaker buttons to replay responses
- **Status Indicators**: Check server and browser compatibility status

## 🔧 Configuration

### Backend Configuration (`server/.env`)

```env
PORT=5000                                    # Server port
CLIENT_URL=http://localhost:3000             # Frontend URL for CORS
# OPENAI_API_KEY=your_api_key_here          # Optional: For OpenAI integration
```

### Frontend Configuration (`client/.env`)

```env
REACT_APP_API_URL=http://localhost:5000      # Backend API URL
```

## 🤖 AI Integration

# Server
PORT=5000
NODE_ENV=development

# OpenAI (REQUIRED)
OPENAI_API_KEY=sk-your-key-here
OPENAI_MODEL=gpt-4o-mini              # or gpt-4o, gpt-3.5-turbo
MAX_TOKENS=500                        # Max response length
TEMPERATURE=0.7                       # Creativity (0.0-2.0)

# System Prompt (customize AI personality)
SYSTEM_PROMPT=You are a helpful, friendly voice assistant...

# CORS
CLIENT_URL=http://localhost:3000
```

### Frontend Configuration (`client/.env`)

```env
REACT_APP_API_URL=http://localhost:5000
```
### OpenAI Integration (Current)

The application uses OpenAI's Chat Completions API with:
- **Modular Service Architecture**: `services/ai.js` handles all AI logic
- **Conversation Context**: Maintains last 5 messages for context
- **Error Handling**: Graceful handling of API failures, rate limits, network issues
- **Token Management**: Configurable max tokens and temperature
- **Streaming Support**: Infrastructure ready for streaming responses

**Key Files:**
- `server/services/ai.js` - OpenAI integration
- `server/controllers/chatController.js` - Chat logic
- `server/routes/chat.js` - API routes
- `server/middleware/rateLimit.js` - Rate limiting

### Switching AI Providers

The modular architecture makes it easy to swap providers:

```javascript
// services/ai.js - Replace OpenAI with Anthropic Claude
const Anthropic = require('@anthropic-ai/sdk');
const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
```

Or use Azure OpenAI, Google Gemini, Cohere, etc.API Endpoints

### POST `/api/chat`
Process chat messages and get AI responses

**Request Body:**
```json
{
  "message": "Hello, how are you?",
Send message and get AI response

**Request:**
```json
{
  "message": "What's the weather like today?",
  "sessionId": "session_123"
}
```

**Response:**
```json
{
  "success": true,
  "response": "I don't have access to real-time weather data, but you can check your local weather service for current conditions!",
  "sessionId": "session_123",
  "timestamp": "2026-04-02T12:00:00.000Z",
  "metadata": {
    "model": "gpt-4o-mini",
    "tokensUsed": 145
  }
}
```

**Rate Limit:** 30 requests/minute per IP

### GET `/api/health`
Server and AI service health check

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2026-04-02T12:00:00.000Z",
  "uptime": 3600,
  "services": {
    "api": "healthy",
    "ai": "healthy"
  },
  "config": {
    "model": "gpt-4o-mini",
    "maxToke 18** - UI framework with hooks
- **Web Speech API** - Speech recognition (SpeechRecognition)
- **Speech Synthesis API** - Text-to-speech (SpeechSynthesis)
- **Axios** - HTTP client for API calls
- **CSS3** - Modern styling with animations

### Backend
- **Node.js** - JavaScript runtime
- **Backend Issues

**"OPENAI_API_KEY not found"**
- ✅ Add API key to `server/.env`
- ✅ Get key from [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)

**"OpenAI service check failed"**
- ✅ Verify API key is valid
- ✅ Check billing is set up
- ✅ Ensure internet connection
- ✅ Check OpenAI status: [https://status.openai.com/](https://status.openai.com/)

**"Port 5000 already in use"**
- ✅ Change `PORT` in `server/.env`
- ✅ Or stop other process using port 5000

**"Too many requests"**
- ✅ Rate limit (30/min) exceeded - wait 60 seconds
- ✅ Or adjust in `middleware/rateLimit.js`

### Frontend Issues

**"Server Offline"**
- ✅ Ensure backend is running (`npm start` in server directory)
- ✅ Check `REACT_APP_API_URL` in `client/.env`

**"AI Not Configured"**
- ✅ Backend started but no OpenAI key
- ✅ Add API key to `server/.env`

**"Browser Not Supported"**
- ✅ Use Chrome, Edge, or Safari (Firefox doesn't support Web Speech API)

**Microphone Not Working**
- ✅ Grant microphone permissions in browser
- ✅ Check browser settings → Privacy → Microphone
- ✅ Ensure microphone is connected and working

**No Audio Output**
- ✅ Check system volume
- ✅ Toggle "Auto-speak responses" off and on
- ✅ Try manual playback button

### Frontend
- **React.js** - UI framework
- **Web Speech API** - Speech recognition
- **Speech Synthesis API** - Text-to-speech
- **Axios** - HTTP client
- **CSS3** - Styling and animations

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management
- **body-parser** - Request body parsing

## 📝 Development

### Adding New Features

1. **Backend**: Add new endpoints in `server/server.js`
2. **Frontend**: Create new components in `client/src/components/`
3. **API Services**: Update `client/src/services/api.js` for new API calls

### Code Structure

- **Frontend Components**: Modular React components with hooks
- **API Layer**: Centralized API calls with error handling
- **Backend Routes**: RESTful API design
- **Error Handling**: Comprehensive error management on both ends

## 🐛 Troubleshooting

### Common Issues

1. **"Server Offline" Error**
   - Ensure backend is running on port 5000
   - Check `.env` configuration
   - Verify no port conflicts

2. **"Browser Not Supported" Error**
   - Use Chrome, Edge, or Safari
   - Check browser version

3. **Microphone Not Working**
   - Grant microphone permissions
   - Check browser settings
   - Ensure microphone is connected

4. **CORS Errors**
   - Verify CLIENT_URL in server `.env`
   - Check CORS configuration in `server.js`

## 📦 Building for Production

### Frontend Build
```bash
cd client
npm run build
```
Creates optimized production build in `client/build/`

### Backend Deployment
- Use process managers like PM2
- Configure environment variables
- Set up reverse proxy (nginx/Apache)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

ISC License - Feel free to use this project for learning and development.

## 🙏 Acknowledgments

- Web Speech API for speech capabilities
- React.js community
- Express.js team
- All open-source contributors

## 📧 Support

For issues and questions:
- Check the troubleshooting section
- Review browser console for errors
- Ensure all dependencies are installed

---

**Made with ❤️ using React and Node.js**

Happy Voice Coding! 🎉
