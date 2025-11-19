# AutoVibe API Documentation

**Version 1.0.0**

Complete REST API reference for integrating AutoVibe with your applications.

---

## 📋 Table of Contents

1. [Getting Started](#getting-started)
2. [Authentication](#authentication)
3. [Endpoints](#endpoints)
4. [Error Handling](#error-handling)
5. [Code Examples](#code-examples)
6. [Rate Limits](#rate-limits)

---

## 🚀 Getting Started

### Base URL
```
http://localhost:3000
```

### Prerequisites
1. AutoVibe must be running
2. You need an API key (get from Settings ⚙️ in AutoVibe)

### Quick Test
```bash
curl http://localhost:3000/health
```

Expected response:
```json
{
  "status": "ok",
  "version": "1.0.0",
  "uptime": 12345.67
}
```

---

## 🔐 Authentication

All API endpoints (except `/health`) require authentication via API key.

### Header Format
```
X-API-Key: your_api_key_here
```

### Getting Your API Key

1. Open AutoVibe
2. Click Settings (⚙️)
3. Scroll to "API Server" section
4. Click "📋 Copy" to copy your API key
5. Click "🔑 Generate New API Key" to create additional keys

### Example Request
```bash
curl -H "X-API-Key: vck_abc123..." http://localhost:3000/api/stats
```

---

## 📡 Endpoints

### 1. Health Check

**GET** `/health`

Check if the API server is running.

**Authentication**: None required

**Response**:
```json
{
  "status": "ok",
  "version": "1.0.0",
  "uptime": 12345.67
}
```

---

### 2. Generate Code

**POST** `/api/generate`

Generate Python code using AI based on a natural language prompt.

**Authentication**: Required

**Request Body**:
```json
{
  "prompt": "Create a function to scrape a website",
  "model": "deepseek-coder:6.7b"  // Optional
}
```

**Response**:
```json
{
  "code": "import requests\nfrom bs4 import BeautifulSoup\n\ndef scrape_website(url):\n    response = requests.get(url)\n    soup = BeautifulSoup(response.content, 'html.parser')\n    return soup.get_text()",
  "model": "deepseek-coder:6.7b"
}
```

**Error Response** (401):
```json
{
  "error": "API key required. Include X-API-Key header."
}
```

**Error Response** (400):
```json
{
  "error": "Prompt is required"
}
```

---

### 3. Run Python Code

**POST** `/api/run`

Execute Python code and get the output.

**Authentication**: Required

**Request Body**:
```json
{
  "code": "print('Hello, World!')\nprint(2 + 2)"
}
```

**Response**:
```json
{
  "output": {
    "stdout": "Hello, World!\n4\n"
  }
}
```

**Error Response**:
```json
{
  "output": {
    "error": "SyntaxError: invalid syntax",
    "stderr": "  File \"script.py\", line 1\n    print('Hello\n         ^\nSyntaxError: EOL while scanning string literal"
  }
}
```

---

### 4. Deploy Script

**POST** `/api/deploy`

Save a Python script to the deployments folder.

**Authentication**: Required

**Request Body**:
```json
{
  "code": "print('Hello, AutoVibe!')",
  "filename": "my_script.py"  // Optional
}
```

**Response**:
```json
{
  "message": "Script deployed successfully",
  "path": "C:\\path\\to\\deployments\\my_script.py",
  "filename": "my_script.py"
}
```

---

### 5. Get API Statistics

**GET** `/api/stats`

Get API usage statistics and server information.

**Authentication**: Required

**Response**:
```json
{
  "totalKeys": 2,
  "recentRequests": [
    {
      "timestamp": "2025-11-18T23:30:00.000Z",
      "method": "POST",
      "path": "/api/generate",
      "ip": "::1"
    }
  ],
  "serverUptime": 12345.67
}
```

---

### 6. List API Keys

**GET** `/api/keys`

List all API keys (masked for security).

**Authentication**: Required

**Response**:
```json
{
  "keys": [
    {
      "key": "vck_abc123...",
      "name": "default",
      "createdAt": "2025-11-18T20:00:00.000Z",
      "lastUsed": "2025-11-18T23:30:00.000Z",
      "requestCount": 42
    }
  ]
}
```

---

### 7. Generate New API Key

**POST** `/api/keys/generate`

Create a new API key.

**Authentication**: Required (existing API key)

**Request Body**:
```json
{
  "name": "My Mobile App"
}
```

**Response**:
```json
{
  "apiKey": "vck_def456...",
  "message": "API key generated successfully"
}
```

---

## ⚠️ Error Handling

### HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 400 | Bad Request - Invalid parameters |
| 401 | Unauthorized - Missing API key |
| 403 | Forbidden - Invalid API key |
| 500 | Internal Server Error |

### Error Response Format
```json
{
  "error": "Description of what went wrong"
}
```

---

## 💻 Code Examples

### Python

```python
import requests

# Configuration
API_KEY = "vck_your_key_here"
BASE_URL = "http://localhost:3000"
headers = {"X-API-Key": API_KEY}

# Example 1: Generate Code
response = requests.post(
    f"{BASE_URL}/api/generate",
    json={"prompt": "Create a function to read a CSV file"},
    headers=headers
)
code = response.json()["code"]
print(code)

# Example 2: Run Code
response = requests.post(
    f"{BASE_URL}/api/run",
    json={"code": "print('Hello from API!')"},
    headers=headers
)
print(response.json()["output"]["stdout"])

# Example 3: Deploy Script
response = requests.post(
    f"{BASE_URL}/api/deploy",
    json={
        "code": "print('Deployed script')",
        "filename": "deployed.py"
    },
    headers=headers
)
print(f"Saved to: {response.json()['path']}")
```

---

### JavaScript/Node.js

```javascript
const axios = require('axios');

const API_KEY = 'vck_your_key_here';
const BASE_URL = 'http://localhost:3000';
const headers = { 'X-API-Key': API_KEY };

// Generate Code
async function generateCode() {
  const response = await axios.post(
    `${BASE_URL}/api/generate`,
    { prompt: 'Create a hello world function' },
    { headers }
  );
  console.log(response.data.code);
}

// Run Code
async function runCode() {
  const response = await axios.post(
    `${BASE_URL}/api/run`,
    { code: "print('Hello!')" },
    { headers }
  );
  console.log(response.data.output.stdout);
}

generateCode();
runCode();
```

---

### cURL

```bash
# Health Check (no auth)
curl http://localhost:3000/health

# Generate Code
curl -X POST http://localhost:3000/api/generate \
  -H "X-API-Key: vck_your_key_here" \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Create a function to parse JSON"}'

# Run Code
curl -X POST http://localhost:3000/api/run \
  -H "X-API-Key: vck_your_key_here" \
  -H "Content-Type: application/json" \
  -d '{"code": "print(2 + 2)"}'

# Deploy Script
curl -X POST http://localhost:3000/api/deploy \
  -H "X-API-Key: vck_your_key_here" \
  -H "Content-Type: application/json" \
  -d '{"code": "print(\"Hello\")", "filename": "test.py"}'

# Get Stats
curl http://localhost:3000/api/stats \
  -H "X-API-Key: vck_your_key_here"
```

---

### C# (.NET)

```csharp
using System;
using System.Net.Http;
using System.Text;
using System.Text.Json;
using System.Threading.Tasks;

class AutoVibeAPI
{
    private static readonly string API_KEY = "vck_your_key_here";
    private static readonly string BASE_URL = "http://localhost:3000";
    private static readonly HttpClient client = new HttpClient();

    static async Task Main()
    {
        client.DefaultRequestHeaders.Add("X-API-Key", API_KEY);

        // Generate Code
        var generateRequest = new
        {
            prompt = "Create a function to read a file"
        };
        
        var json = JsonSerializer.Serialize(generateRequest);
        var content = new StringContent(json, Encoding.UTF8, "application/json");
        
        var response = await client.PostAsync($"{BASE_URL}/api/generate", content);
        var result = await response.Content.ReadAsStringAsync();
        
        Console.WriteLine(result);
    }
}
```

---

## 🔄 Rate Limits

Currently, there are **no rate limits** on the API. However, keep in mind:

- AI code generation can take 5-30 seconds depending on complexity
- Running code is limited by your system resources
- The API server runs single-threaded

**Best Practices**:
- Don't send multiple generate requests simultaneously
- Wait for responses before sending new requests
- Implement timeout handling (30s recommended)

---

## 🔒 Security Best Practices

1. **Keep API Keys Secret**
   - Never commit API keys to version control
   - Use environment variables
   - Rotate keys regularly

2. **Local Only**
   - The API server only listens on `localhost`
   - Not accessible from other machines by default
   - Perfect for local integrations

3. **HTTPS**
   - Currently HTTP only (localhost)
   - For production, consider reverse proxy with HTTPS

---

## 🐛 Troubleshooting

### Connection Refused
```
Error: connect ECONNREFUSED 127.0.0.1:3000
```
**Solution**: Make sure AutoVibe is running

### 401 Unauthorized
```json
{"error": "API key required. Include X-API-Key header."}
```
**Solution**: Add `X-API-Key` header with your API key

### 403 Forbidden
```json
{"error": "Invalid API key"}
```
**Solution**: Check your API key is correct (copy from AutoVibe Settings)

### Timeout
**Solution**: AI generation can be slow. Increase timeout to 30-60 seconds

---

## 📞 Support

For issues or questions:
- Check AutoVibe is running
- Verify Ollama is installed and running
- Check the console in AutoVibe for errors
- Ensure port 3000 is not blocked by firewall

---

## 🔄 Changelog

### v1.0.0 (2025-11-18)
- Initial API release
- Code generation endpoint
- Script execution endpoint
- Deployment endpoint
- API key management
- Statistics endpoint

---

**AutoVibe API** - Automate with AI, Integrate with Ease

For more information, see the main README.md
