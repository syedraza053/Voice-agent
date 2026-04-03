# 📘 API Reference - Voice Agent

## Base URL

```
http://localhost:5000/api
```

---

## Authentication

Currently, the API does not require authentication. In production, you should implement:
- API keys for client authentication
- JWT tokens for user sessions
- OAuth 2.0 for third-party integrations

---

## Rate Limits

| Endpoint | Rate Limit | Window |
|----------|------------|--------|
| `/api/chat` | 30 requests | 1 minute |
| All other endpoints | 100 requests | 1 minute |

**Rate Limit Headers:**
- `RateLimit-Limit`: Maximum requests allowed
- `RateLimit-Remaining`: Requests remaining
- `RateLimit-Reset`: Time when limit resets (Unix timestamp)

**Response when exceeded:**
```json
{
  "success": false,
  "error": "Too many requests. Please wait a moment before trying again.",
  "retryAfter": 60
}
```

---

## Endpoints

### 1. Chat with AI

**POST** `/api/chat`

Send a message and receive an AI-generated response.

#### Request

**Headers:**
```
Content-Type: application/json
```

**Body:**
```json
{
  "message": "What is the capital of France?",
  "sessionId": "session_12345"
}
```

**Parameters:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| message | string | Yes | User's message (1-1000 characters) |
| sessionId | string | No | Session identifier for conversation context (default: "default") |

#### Response

**Success (200 OK):**
```json
{
  "success": true,
  "response": "The capital of France is Paris, one of the most beautiful and culturally rich cities in the world!",
  "sessionId": "session_12345",
  "timestamp": "2026-04-02T12:00:00.000Z",
  "metadata": {
    "model": "gpt-4o-mini",
    "tokensUsed": 145
  }
}
```

**Error Responses:**

**400 Bad Request** - Invalid input:
```json
{
  "success": false,
  "error": "Message is required"
}
```

**429 Too Many Requests** - Rate limit exceeded:
```json
{
  "success": false,
  "error": "Too many requests. Please wait a moment before trying again.",
  "retryAfter": 60
}
```

**503 Service Unavailable** - AI service not configured:
```json
{
  "success": false,
  "error": "AI service is not properly configured. Please contact support.",
  "timestamp": "2026-04-02T12:00:00.000Z"
}
```

#### Example

**cURL:**
```bash
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Tell me a fun fact about Mars",
    "sessionId": "user_123"
  }'
```

**JavaScript (Axios):**
```javascript
const response = await axios.post('http://localhost:5000/api/chat', {
  message: 'Tell me a fun fact about Mars',
  sessionId: 'user_123'
});
console.log(response.data.response);
```

**JavaScript (Fetch):**
```javascript
const response = await fetch('http://localhost:5000/api/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    message: 'Tell me a fun fact about Mars',
    sessionId: 'user_123'
  })
});
const data = await response.json();
console.log(data.response);
```

---

### 2. Get Conversation History

**GET** `/api/chat/history/:sessionId`

Retrieve conversation history for a specific session.

#### Request

**Path Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| sessionId | string | Session identifier |

#### Response

**Success (200 OK):**
```json
{
  "success": true,
  "sessionId": "session_12345",
  "history": [
    {
      "role": "user",
      "content": "What is the capital of France?"
    },
    {
      "role": "assistant",
      "content": "The capital of France is Paris!"
    },
    {
      "role": "user",
      "content": "Tell me more about it."
    },
    {
      "role": "assistant",
      "content": "Paris is known for the Eiffel Tower, Louvre Museum, and its rich cultural heritage."
    }
  ],
  "messageCount": 4
}
```

#### Example

**cURL:**
```bash
curl http://localhost:5000/api/chat/history/session_12345
```

**JavaScript:**
```javascript
const response = await axios.get('http://localhost:5000/api/chat/history/session_12345');
console.log(response.data.history);
```

---

### 3. Clear Conversation History

**DELETE** `/api/chat/history/:sessionId`

Clear all conversation history for a specific session.

#### Request

**Path Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| sessionId | string | Session identifier |

#### Response

**Success (200 OK):**
```json
{
  "success": true,
  "message": "Conversation history cleared",
  "sessionId": "session_12345"
}
```

#### Example

**cURL:**
```bash
curl -X DELETE http://localhost:5000/api/chat/history/session_12345
```

**JavaScript:**
```javascript
await axios.delete('http://localhost:5000/api/chat/history/session_12345');
```

---

### 4. Get Active Sessions

**GET** `/api/chat/sessions`

Get count and list of active sessions (admin/debug endpoint).

#### Response

**Success (200 OK):**
```json
{
  "success": true,
  "activeSessionsCount": 3,
  "sessions": [
    "session_12345",
    "session_67890",
    "default"
  ]
}
```

#### Example

**cURL:**
```bash
curl http://localhost:5000/api/chat/sessions
```

---

### 5. Health Check

**GET** `/api/health`

Check server and AI service health status.

#### Response

**Success (200 OK):**
```json
{
  "status": "ok",
  "timestamp": "2026-04-02T12:00:00.000Z",
  "uptime": 3600,
  "environment": "development",
  "services": {
    "api": "healthy",
    "ai": "healthy"
  },
  "config": {
    "model": "gpt-4o-mini",
    "maxTokens": 500,
    "temperature": 0.7
  }
}
```

**AI Service Unavailable:**
```json
{
  "status": "ok",
  "timestamp": "2026-04-02T12:00:00.000Z",
  "uptime": 3600,
  "environment": "development",
  "services": {
    "api": "healthy",
    "ai": "unavailable"
  },
  ...
}
```

#### Example

**cURL:**
```bash
curl http://localhost:5000/api/health
```

**JavaScript:**
```javascript
const health = await axios.get('http://localhost:5000/api/health');
console.log(health.data.services);
```

---

## Error Codes

| Code | Meaning | Common Causes |
|------|---------|---------------|
| 400 | Bad Request | Invalid input, missing required fields |
| 404 | Not Found | Endpoint doesn't exist |
| 429 | Too Many Requests | Rate limit exceeded |
| 500 | Internal Server Error | Unexpected server error |
| 503 | Service Unavailable | Groq API not configured or unavailable |

---

## Error Response Format

All errors follow this format:

```json
{
  "success": false,
  "error": "Human-readable error message",
  "timestamp": "2026-04-02T12:00:00.000Z"
}
```

---

## Conversation Context

The API maintains conversation context using the `sessionId`:

- **Last 5 Messages**: Only the most recent 5 messages are sent to the AI for context
- **Last 10 Stored**: Up to 10 messages are stored in memory per session
- **Memory Management**: Older messages are automatically removed
- **Session Isolation**: Different sessions don't share context

**Best Practices:**
- Use unique `sessionId` per user
- Use format: `user_{userId}` or `session_{timestamp}`
- Clear history when starting new conversation topic

---

## Groq API Integration Details

### Models Supported (All FREE!)

| Model | Description | Speed | Quality | Cost |
|-------|-------------|-------|---------|------|
| mixtral-8x7b-32768 | Balanced, recommended | ⚡⚡⚡ | ⭐⭐⭐⭐ | FREE ✅ |
| llama2-70b-4096 | Most capable, reasoning | ⚡⚡ | ⭐⭐⭐⭐⭐ | FREE ✅ |
| gemma-7b-it | Fast, lightweight | ⚡⚡⚡⚡ | ⭐⭐⭐ | FREE ✅ |

### Token Usage

**Response Metadata:**
```json
{
  "metadata": {
    "model": "gpt-4o-mini",
    "tokensUsed": 145,
    "promptTokens": 78,
    "completionTokens": 67,
    "finishReason": "stop"
  }
}
```

**Token Limits:**
- Default: 500 tokens per response
- Configurable via `MAX_TOKENS` environment variable
- 1 token ≈ 4 characters in English

### Cost Estimation

**GPT-4o-mini (recommended):**
- Input: $0.15 per 1M tokens
- Output: $0.60 per 1M tokens
- Average conversation: ~200-500 tokens
- Cost per conversation: ~$0.00003 - $0.00008

---

## CORS Configuration

**Allowed Origins:**
- Default: `http://localhost:3000`
- Configurable via `CLIENT_URL` environment variable

**Allowed Methods:**
- GET, POST, DELETE, OPTIONS

**Allowed Headers:**
- Content-Type, Authorization

---

## Security Considerations

### Production Recommendations

1. **API Authentication**: Implement API keys or JWT tokens
2. **HTTPS Only**: Use SSL/TLS in production
3. **Environment Variables**: Never hardcode API keys
4. **Rate Limiting**: Adjust limits based on your needs
5. **Input Sanitization**: Already implemented via middleware
6. **CORS Whitelisting**: Restrict to your domain only
7. **Logging**: Monitor API usage and errors
8. **API Key Rotation**: Regularly rotate Groq keys

### Current Security Features

- ✅ Helmet.js security headers
- ✅ CORS protection
- ✅ Rate limiting
- ✅ Input validation
- ✅ Error sanitization
- ✅ Request size limits

---

## Testing the API

### Using Postman

1. Import the endpoints
2. Set `Content-Type: application/json`
3. Send POST request to `/api/chat`
4. Check response status and data

### Using Thunder Client (VS Code)

```json
POST http://localhost:5000/api/chat
Content-Type: application/json

{
  "message": "Hello, AI!",
  "sessionId": "test_123"
}
```

### Automated Testing

```javascript
// Jest/Mocha example
describe('Chat API', () => {
  it('should return AI response', async () => {
    const res = await request(app)
      .post('/api/chat')
      .send({ message: 'Hello', sessionId: 'test' });
    
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.response).toBeDefined();
  });
});
```

---

## Changelog

### v3.0.0 (2026-04-03) - Groq Migration
- ✅ Groq API integration (Free & Open Source)
- ✅ Switched from OpenAI to Mixtral-8x7b (free model)
- ✅ No API cost, no credit card required
- ✅ Improved inference speed with Groq
- ✅ Maintained all production features
- ✅ Updated documentation and guides

### v2.0.0 (2026-04-02)
- ✅ OpenAI GPT integration
- ✅ Modular architecture (routes, controllers, services)
- ✅ Enhanced error handling
- ✅ Rate limiting
- ✅ Input validation
- ✅ Conversation context management
- ✅ Health check with AI status
- ✅ Token usage tracking

### v1.0.0 (Initial)
- Basic mock responses
- Simple conversation storage

---

## Support

For issues or questions:
- Check [Troubleshooting Guide](README.md#troubleshooting)
- Review server logs for detailed errors
- Verify Groq API status: [https://status.groq.com/](https://status.groq.com/)
- Check Groq console: [https://console.groq.com/](https://console.groq.com/)
- Groq documentation: [https://console.groq.com/docs/](https://console.groq.com/docs/)
