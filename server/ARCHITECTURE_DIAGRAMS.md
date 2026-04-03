# 🏗️ Backend Architecture Diagram

## Overall Architecture Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                        BROWSER / CLIENT                         │
│                    (React Frontend at :3000)                    │
└────────────────────────────┬────────────────────────────────────┘
                             │
                    POST /api/chat (message)
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    NETWORK / HTTP LAYER                         │
│                                                                 │
│                    Express.js Server (:5000)                   │
└────────────────────────────┬────────────────────────────────────┘
                             │
                 ┌───────────┴───────────┐
                 │                       │
                 ▼                       ▼
           ┌──────────────┐      ┌──────────────┐
           │   CORS       │      │   Helmet     │
           │  Middleware  │      │  (Security)  │
           └──────────────┘      └──────────────┘
                 │                       │
                 └───────────┬───────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │ Rate Limiting   │
                    │  Middleware     │
                    │ (30 req/min)    │
                    └────────┬────────┘
                             │
           ┌─────────────────┴────────────────┐
           │                                  │
           ▼                                  ▼
    ┌────────────────┐            ┌──────────────────┐
    │  Validation    │            │   Body Parser    │
    │  Middleware    │            │   Middleware     │
    └────────┬───────┘            └──────────────────┘
             │
             └─────────────────┬─────────────────┐
                               │                 │
                      ┌────────▼────────┐        │
                      │   routes/chat.js│        │
                      │  (Endpoints)    │        │
                      └────────┬────────┘        │
                               │                 │
                      ┌────────▼────────┐        │
                      │   controllers/  │        │
                      │  chatController │        │
                      │   (Handler)     │        │
                      └────────┬────────┘        │
                               │                 │
                      ┌────────▼────────┐        │
                      │   services/ai.js│        │
                      │  (Groq API)     │        │
                      └────────┬────────┘        │
                               │                 │
                               │ Reads from      │
                               │                 │
                               ▼                 │
                      ┌──────────────────┐       │
                      │ config/index.js  │◄──────┘
                      │  (Configuration) │
                      │                  │
                      │ • server.*       │
                      │ • ai.*           │
                      │ • rateLimiting.* │
                      │ • conversation.* │
                      └────────┬─────────┘
                               │
                               │ Reads
                               ▼
                      ┌──────────────────┐
                      │  .env file       │
                      │  (Secrets)       │
                      │                  │
                      │ GROQ_API_KEY     │
                      │ GROQ_MODEL       │
                      │ etc.             │
                      └──────────────────┘
```

---

## Request/Response Cycle

```
1. USER INTERACTION
   └─ Voice input → Browser captures speech

2. HTTP REQUEST
   POST /api/chat
   {
     "message": "Hello, how are you?",
     "sessionId": "session_123"
   }

3. MIDDLEWARE PIPELINE
   Rate Limit Check
   ├─ Is user under 30 req/min? → Yes, continue
   ├─ No? → Return 429 error
   │
   Validation Check
   ├─ Is message between 1-1000 chars? → Yes, continue
   ├─ No? → Return validation error
   │
   Body Parser
   └─ Parse JSON body

4. ROUTING
   routes/chat.js
   └─ Match POST /api/chat → Call controller

5. CONTROLLER
   chatController.js
   ├─ Extract message from request
   ├─ Validate format
   ├─ Call AI service
   └─ Format response

6. SERVICE INTEGRATION
   services/ai.js
   ├─ Load config (model, tokens, etc.)
   ├─ Format messages
   ├─ Call Groq API
   │  └─ groq.chat.completions.create({
   │       model: "llama-3.1-8b-instant",
   │       maxTokens: 500,
   │       temperature: 0.7
   │     })
   └─ Parse response

7. CONFIGURATION
   config/index.js
   └─ Provides all settings used above

8. HTTP RESPONSE
   200 OK
   {
     "success": true,
     "response": "I'm doing well, thank you!",
     "metadata": {
       "model": "llama-3.1-8b-instant",
       "tokensUsed": 27
     }
   }

9. BROWSER PROCESSING
   ├─ Display response
   ├─ Convert to speech
   └─ Play audio to user
```

---

## Configuration Dependencies

```
config/index.js
│
├─── server.*
│    ├─ Loaded by: server.js
│    ├─ Used for: Port, CORS, environment
│    └─ Values: port, environment, clientUrl
│
├─── ai.*
│    ├─ Loaded by: services/ai.js
│    ├─ Used for: Groq API integration
│    └─ Values: apiKey, model, maxTokens, temperature
│
├─── rateLimiting.*
│    ├─ Loaded by: middleware/rateLimit.js
│    ├─ Used for: Request throttling
│    └─ Values: windowMs, max, message
│
├─── conversation.*
│    ├─ Loaded by: services/ai.js
│    ├─ Used for: Memory management
│    └─ Values: historyLength, contextWindow
│
└─── logging.*
     ├─ Loaded by: server.js (future)
     ├─ Used for: Log output control
     └─ Values: level, format
```

---

## File Dependencies

```
server.js
├─ Imports: config/index.js
├─ Imports: routes/chat.js
├─ Imports: middleware/rateLimit.js
└─ Imports: services/ai.js

routes/chat.js
├─ Imports: controllers/chatController.js
├─ Imports: middleware/validation.js
└─ Imports: middleware/rateLimit.js

controllers/chatController.js
├─ Imports: services/ai.js
└─ Imports: middleware/validation.js

services/ai.js
├─ Imports: config/index.js
├─ Imports: groq-sdk (npm)
└─ (No other server files)

middleware/rateLimit.js
├─ Imports: config/index.js
└─ Imports: express-rate-limit (npm)

config/index.js
├─ Imports: dotenv (npm)
└─ Reads .env file
```

**Rule**: Lower layers don't import from higher layers  
✅ services/ai.js imports config  
❌ config imports services  

---

## Layer Responsibilities

```
┌────────────────────────────────┐
│   HTTP / ROUTING LAYER         │
│                                │
│  server.js (Express setup)     │
│  routes/chat.js (Endpoints)    │
│                                │
│  Responsibility: Map URLs to   │
│  handlers, set up HTTP layer   │
└────────────────────────────────┘
           │
           ▼
┌────────────────────────────────┐
│   MIDDLEWARE LAYER             │
│                                │
│  rateLimit.js                  │
│  validation.js                 │
│  helmet, cors, body-parser     │
│                                │
│  Responsibility: Process       │
│  requests before they reach    │
│  business logic                │
└────────────────────────────────┘
           │
           ▼
┌────────────────────────────────┐
│   CONTROLLER LAYER             │
│                                │
│  chatController.js             │
│                                │
│  Responsibility: Orchestrate   │
│  request processing, call      │
│  services, format responses    │
└────────────────────────────────┘
           │
           ▼
┌────────────────────────────────┐
│   SERVICE LAYER                │
│                                │
│  services/ai.js                │
│                                │
│  Responsibility: Handle        │
│  business logic, API calls,    │
│  data transformation           │
└────────────────────────────────┘
           │
           ▼
┌────────────────────────────────┐
│   CONFIGURATION LAYER          │
│                                │
│  config/index.js               │  ← Central hub
│                                │
│  Responsibility: Load &        │
│  validate environment, provide │
│  typed config objects          │
└────────────────────────────────┘
           │
           ▼
┌────────────────────────────────┐
│   DATA LAYER                   │
│                                │
│  .env (secrets)                │
│  .env.example (template)       │
│                                │
│  Responsibility: Store         │
│  environment variables         │
└────────────────────────────────┘
```

---

## Data Flow Example: Chat Message

```
Browser:
  User speaks: "Hello"
  │
  ▼
  POST /api/chat
  { message: "Hello", sessionId: "session_123" }
  │
  ▼
Server (server.js):
  Receives request
  │
  ▼
Middleware Stack:
  1. CORS → ✅ Allow
  2. Rate Limit → ✅ 1/30 under limit
  3. Body Parser → ✅ Valid JSON
  4. Validation → ✅ "Hello" is valid
  │
  ▼
Route Handler (routes/chat.js):
  POST /api/chat matched
  Call controller.handleChatMessage()
  │
  ▼
Controller (chatController.js):
  1. Extract message: "Hello"
  2. Call service
  │
  ▼
Service (services/ai.js):
  1. Load config: config.ai.model = "llama-3.1-8b-instant"
  2. Format request
  3. Call Groq API
  4. Parse response: "Hi! I'm doing great!"
  │
  ▼
Controller (continues):
  1. Format response JSON
  2. Send to client
  │
  ▼
Browser:
  { success: true, response: "Hi! I'm doing great!" }
  Convert to speech
  Play to user
```

---

## Configuration Loading Sequence

```
1. Node.js starts
   └─ Loads server.js

2. server.js
   └─ Requires config/index.js

3. config/index.js
   ├─ Calls require('dotenv').config()
   ├─ Reads .env file
   ├─ Maps process.env → config object
   ├─ Validates critical values
   └─ Exports config

4. server.js (continued)
   ├─ Receives config object
   ├─ Uses: config.server.port
   ├─ Uses: config.server.clientUrl
   └─ Sets up Express

5. middleware/rateLimit.js
   ├─ Requires config
   ├─ Uses: config.rateLimiting.chatEndpointLimit
   └─ Exported to Express

6. services/ai.js
   ├─ Requires config
   ├─ Uses: config.ai.apiKey
   ├─ Uses: config.ai.model
   └─ Initializes Groq client

7. All layers ready
   └─ Server starts listening
```

---

This architecture ensures:
- ✅ **Separation of Concerns** - Each layer has one job
- ✅ **Single Responsibility** - Easy to test & maintain
- ✅ **Configuration Centralization** - All settings in one place
- ✅ **Clean Dependencies** - Proper dependency flow
- ✅ **Scalability** - Easy to add new features
- ✅ **Professional Structure** - Industry standard

Your backend is enterprise-ready! 🚀
