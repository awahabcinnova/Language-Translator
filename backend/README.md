# AI Language Translation API

A FastAPI-based web service for translating text between languages using GROQ AI's advanced language models.

## 🌟 Features

- **AI-Powered Translation**: High-quality translations using GROQ's cutting-edge models
- **RESTful API Design**: Clean, standardized endpoints following best practices
- **Robust Error Handling**: Comprehensive error management with descriptive messages
- **Secure Configuration**: Environment-based API key management for security
- **Flexible Model Selection**: Configurable model names for different use cases
- **CORS Support**: Properly configured cross-origin resource sharing
- **Interactive Documentation**: Auto-generated API docs with Swagger UI
- **Fast Performance**: Built with FastAPI for optimal speed and efficiency

## 📋 Requirements

- **Python**: 3.8 or higher
- **FastAPI**: Modern, fast web framework
- **Uvicorn**: Lightning-fast ASGI server
- **python-dotenv**: Environment variable management
- **Groq**: Official GROQ API client
- **GROQ API Key**: From [console.groq.com](https://console.groq.com)

## 🚀 Installation

### Prerequisites Setup

1. **Get GROQ API Key**:
   - Visit [GROQ Console](https://console.groq.com/)
   - Sign in or create an account
   - Navigate to API Keys section
   - Generate a new API key

2. **Clone and Setup**:
   ```bash
   # Clone the repository
   git clone <repository-url>
   cd backend
   
   # Create virtual environment (recommended)
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   
   # Install dependencies
   pip install -r requirements.txt
   ```

## ⚙️ Configuration

### Environment Setup

1. **Create Environment File**:
   ```bash
   # Copy example file
   cp .env.example .env
   
   # Or create manually
   touch .env
   ```

2. **Configure Variables**:
   ```env
   # Required - Your GROQ API key
   GROQ_API_KEY=your_actual_groq_api_key_here
   
   # Optional - Model selection
   MODEL_NAME=openai/gpt-oss-120b
   
   # Optional - CORS configuration
   CORS_ORIGINS=http://localhost:5173,https://yourdomain.com
   ```

### Environment Variables Reference

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `GROQ_API_KEY` | Your GROQ API key | ✅ Yes | None |
| `MODEL_NAME` | Translation model to use | ❌ No | `openai/gpt-oss-120b` |
| `CORS_ORIGINS` | Allowed origins (comma-separated) | ❌ No | `http://localhost:5173` |

## ▶️ Usage

### Development Server

```bash
# Start development server with auto-reload
python main.py

# Alternative with uvicorn directly
uvicorn main:app --reload --port 8000
```

### Production Server

```bash
# Start production server
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
```

### Access Points

- **API Base**: `http://localhost:8000`
- **Swagger Docs**: `http://localhost:8000/docs`
- **ReDoc Docs**: `http://localhost:8000/redoc`
- **Health Check**: `http://localhost:8000/`

## 📡 API Endpoints

### POST `/translate`

Translates text from a source language to a target language using GROQ AI.

#### Request
```http
POST /translate
Content-Type: application/json
```

```json
{
  "text": "Hello, how are you today?",
  "source_lang": "English",
  "target_lang": "Spanish"
}
```

#### Response
```json
{
  "translated_text": "Hola, ¿cómo estás hoy?",
  "source_lang": "English",
  "target_lang": "Spanish"
}
```

#### Fields

| Field | Type | Description |
|-------|------|-------------|
| `text` | string | Text to translate (required) |
| `source_lang` | string | Source language name (optional, defaults to "English") |
| `target_lang` | string | Target language name (required) |

#### Response Fields

| Field | Type | Description |
|-------|------|-------------|
| `translated_text` | string | The translated text |
| `source_lang` | string | The source language |
| `target_lang` | string | The target language |

## 🌍 Supported Languages

The API supports translation between any languages that the configured GROQ model understands. Common languages include:

- English
- Spanish
- French
- German
- Italian
- Portuguese
- Russian
- Chinese
- Japanese
- Korean
- Urdu
- And many more...

> **Note**: Language support depends on the GROQ model being used. More advanced models typically support a wider range of languages.

## 🔗 GROQ API Integration

### Getting Started with GROQ

1. **Account Setup**:
   - Visit [GROQ Console](https://console.groq.com/)
   - Sign in or create a new account
   - Complete any required verification steps

2. **API Key Generation**:
   - Navigate to the **API Keys** section
   - Click **Create New Key**
   - Give your key a descriptive name
   - Copy the generated key immediately (it won't be shown again)

3. **Configuration**:
   ```bash
   # In your .env file
   GROQ_API_KEY=gsk_your_generated_key_here
   ```

### Important Notes

- ✅ A valid GROQ API key is **required** for the service to function
- ⚠️ Invalid or expired keys will result in authentication errors
- 💰 Be aware of usage limits and pricing on your GROQ account
- 🔐 Keep your API key secure and never commit it to version control

## ⚠️ Error Handling

### Startup Errors

| Error | Cause | Solution |
|-------|-------|----------|
| `RuntimeError: GROQ_API_KEY is not set` | Missing API key | Set `GROQ_API_KEY` in `.env` |

### Runtime Errors

| HTTP Status | Error Type | Description | Solution |
|-------------|------------|-------------|----------|
| 500 | API Error | GROQ service unavailable | Check API key validity, network connectivity |
| 500 | Translation Failed | Model error or timeout | Retry request, check input text |
| 422 | Validation Error | Invalid request format | Check request body format |

### Logging

All errors are logged to console for debugging purposes. In production, consider implementing proper logging to files.

## 🧪 Testing

### Automated Testing

```bash
# Run all tests
python -m pytest tests/ -v

# Run specific test file
python -m pytest tests/test_translation.py -v

# Run with coverage
python -m pytest --cov=app tests/
```

### Manual Testing

Test the API endpoints using curl:

```bash
# Test translation endpoint
curl -X POST http://localhost:8000/translate \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Hello world",
    "source_lang": "English",
    "target_lang": "Spanish"
  }'
```

### API Documentation Testing

Visit the interactive documentation:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## 📁 Project Structure

```
backend/
├── main.py          # Main FastAPI application with endpoints
├── requirements.txt # Python dependencies list
├── .env.example     # Template for environment variables
├── .env             # Local environment variables (gitignored)
├── tests/           # Test files (if created)
├── README.md        # This documentation
└── __pycache__/     # Python cache files (gitignored)
```

## 🛠️ Technologies Used

| Technology | Purpose | Version |
|------------|---------|---------|
| **[FastAPI](https://fastapi.tiangolo.com)** | High-performance web framework | 0.104.1 |
| **[Uvicorn](https://www.uvicorn.org)** | ASGI server implementation | 0.24.0 |
| **[Groq](https://github.com/groq/groq-python)** | Official GROQ API client | 0.9.0 |
| **[python-dotenv](https://github.com/theskumar/python-dotenv)** | Environment variable loader | 1.0.0 |
| **[Pydantic](https://docs.pydantic.dev)** | Data validation and settings management | *(included with FastAPI)* |

## 🔒 Security

### Best Practices Implemented

✅ **API Key Management**
- Keys stored in environment variables
- Never committed to version control
- Loaded securely at runtime

✅ **Input Validation**
- Request data validated with Pydantic models
- Type checking and constraints enforced
- Sanitization of user inputs

✅ **CORS Configuration**
- Explicitly defined allowed origins
- Controlled access to API endpoints
- Prevents unauthorized cross-site requests

✅ **Error Handling**
- Generic error messages for security
- Detailed logging for developers
- No exposure of internal system details

### Production Security Recommendations

- [ ] Use HTTPS in production
- [ ] Implement rate limiting
- [ ] Add authentication/authorization
- [ ] Set up monitoring and alerting
- [ ] Regular security audits
- [ ] Keep dependencies updated

## 📄 License

This project is open source and available under the [MIT License](../LICENSE).

```
MIT License

Copyright (c) 2026 Translator Application

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```