# Vibe Coder API Documentation

## Base URL
```
http://localhost:3000
```

## Authentication
All API requests (except `/health`) require an API key in the header:
```
X-API-Key: your_api_key_here
```

## Endpoints

### Health Check
**GET** `/health`
- No authentication required
- Returns server status

**Response:**
```json
{
  "status": "ok",
  "version": "1.0.0",
  "uptime": 12345.67
}
```

### Generate Code
**POST** `/api/generate`
- Generate Python code using AI

**Request:**
```json
{
  "prompt": "Create a function to scrape a website",
  "model": "deepseek-coder:6.7b"
}
```

**Response:**
```json
{
  "code": "def scrape_website(url):\n    ...",
  "model": "deepseek-coder:6.7b"
}
```

### Run Python Code
**POST** `/api/run`
- Execute Python code and get output

**Request:**
```json
{
  "code": "print('Hello, World!')"
}
```

**Response:**
```json
{
  "output": {
    "stdout": "Hello, World!\n"
  }
}
```

### Deploy Script
**POST** `/api/deploy`
- Save a Python script to the deployments folder

**Request:**
```json
{
  "code": "print('Hello')",
  "filename": "my_script.py"
}
```

**Response:**
```json
{
  "message": "Script deployed successfully",
  "path": "/path/to/deployments/my_script.py",
  "filename": "my_script.py"
}
```

### Get API Stats
**GET** `/api/stats`
- Get API usage statistics

**Response:**
```json
{
  "totalKeys": 2,
  "recentRequests": [...],
  "serverUptime": 12345.67
}
```

### Manage API Keys
**POST** `/api/keys/generate`
- Generate a new API key

**Request:**
```json
{
  "name": "My New App"
}
```

**Response:**
```json
{
  "apiKey": "vck_abc123...",
  "message": "API key generated successfully"
}
```

**GET** `/api/keys`
- List all API keys (masked)

## Example Usage

### Python
```python
import requests

API_KEY = "your_api_key_here"
BASE_URL = "http://localhost:3000"

headers = {"X-API-Key": API_KEY}

# Generate code
response = requests.post(
    f"{BASE_URL}/api/generate",
    json={"prompt": "Create a web scraper"},
    headers=headers
)
print(response.json()["code"])

# Run code
response = requests.post(
    f"{BASE_URL}/api/run",
    json={"code": "print('Hello from API!')"},
    headers=headers
)
print(response.json()["output"])
```

### JavaScript/Node.js
```javascript
const axios = require('axios');

const API_KEY = 'your_api_key_here';
const BASE_URL = 'http://localhost:3000';

const headers = { 'X-API-Key': API_KEY };

// Generate code
axios.post(`${BASE_URL}/api/generate`, {
  prompt: 'Create a web scraper'
}, { headers })
  .then(res => console.log(res.data.code));

// Run code
axios.post(`${BASE_URL}/api/run`, {
  code: "print('Hello from API!')"
}, { headers })
  .then(res => console.log(res.data.output));
```

### cURL
```bash
# Health check
curl http://localhost:3000/health

# Generate code
curl -X POST http://localhost:3000/api/generate \
  -H "X-API-Key: your_api_key_here" \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Create a hello world function"}'

# Run code
curl -X POST http://localhost:3000/api/run \
  -H "X-API-Key: your_api_key_here" \
  -H "Content-Type: application/json" \
  -d '{"code": "print(\"Hello, World!\")"}'
```
