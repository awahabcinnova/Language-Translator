# AI Language Translator Application

A full-stack language translation application featuring a modern React frontend and FastAPI backend powered by GROQ AI for high-quality translations.

## 🌟 Features

### Frontend (React + Vite)
- **Dual Card Interface**: Clean side-by-side layout for input and output
- **Multi-language Support**: 11+ languages including English, Urdu, Spanish, French, German, and more
- **Smart Input Management**: 800-character limit with real-time character counting
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Dark theme with sleek aesthetics and intuitive user experience
- **Copy Functionality**: Easy text copying for both input and translated text

### Backend (FastAPI + GROQ AI)
- **AI-Powered Translation**: Utilizes GROQ's advanced language models
- **RESTful API**: Clean, well-documented endpoints
- **Secure Configuration**: Environment-based API key management
- **CORS Support**: Properly configured cross-origin resource sharing
- **Error Handling**: Comprehensive error management and logging
- **Fast Performance**: Built with FastAPI for optimal speed

## 🏗️ Architecture

```
Translator/
├── backend/           # FastAPI backend service
│   ├── main.py       # API endpoints and logic
│   ├── requirements.txt # Python dependencies
│   └── .env          # Environment variables (gitignored)
└── translator-app/    # React frontend application
    ├── src/          # Source code
    ├── package.json  # NPM dependencies
    └── .env          # Environment variables (gitignored)
```

## 🚀 Quick Start

### Prerequisites
- **Node.js** v18 or higher
- **Python** v3.8 or higher
- **GROQ API Key** from [console.groq.com](https://console.groq.com)

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install Python dependencies
pip install -r requirements.txt

# Create environment file
cp .env.example .env  # or create .env manually

# Configure your GROQ API key in .env
echo "GROQ_API_KEY=your_actual_api_key_here" > .env

# Start the backend server
python main.py
```

Backend will be available at: `http://localhost:8000`

### 2. Frontend Setup

```bash
# Navigate to frontend directory
cd translator-app

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will be available at: `http://localhost:5173`

## 🔧 Configuration

### Backend Environment Variables

Create a `.env` file in the `backend/` directory:

```env
GROQ_API_KEY=your_groq_api_key_here
MODEL_NAME=openai/gpt-oss-120b
CORS_ORIGINS=http://localhost:5173
```

### Frontend Environment Variables

Create a `.env` file in the `translator-app/` directory:

```env
VITE_API_URL=http://localhost:8000
```

## 📡 API Documentation

### POST `/translate`

Translates text between languages using GROQ AI.

**Request:**
```json
{
  "text": "Hello, how are you?",
  "source_lang": "English",
  "target_lang": "Spanish"
}
```

**Response:**
```json
{
  "translated_text": "Hola, ¿cómo estás?",
  "source_lang": "English",
  "target_lang": "Spanish"
}
```

## 🛠️ Development

### Backend Development

```bash
# Run with auto-reload during development
uvicorn main:app --reload --port 8000

# Access interactive API documentation
# Open http://localhost:8000/docs
```

### Frontend Development

```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

## 🧪 Testing

### Backend Testing
```bash
cd backend
python -m pytest tests/ -v
```

### Frontend Testing
```bash
cd translator-app
npm test
```

## 📦 Deployment

### Backend Deployment Options
- **Docker**: Containerize with provided Dockerfile
- **Cloud Platforms**: Deploy to Heroku, Railway, or Render
- **VPS**: Deploy on any Linux server with systemd service

### Frontend Deployment Options
- **Vercel**: Zero-config deployment
- **Netlify**: Drag-and-drop deployment
- **GitHub Pages**: Static site hosting
- **Traditional Hosting**: Upload build files to any static host

## 🔒 Security

- ✅ API keys stored in environment variables
- ✅ CORS properly configured
- ✅ Input validation and sanitization
- ✅ Rate limiting recommended for production
- ✅ HTTPS enforcement in production

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [GROQ](https://groq.com) for providing the AI translation service
- [FastAPI](https://fastapi.tiangolo.com) for the backend framework
- [React](https://react.dev) for the frontend library
- [Vite](https://vitejs.dev) for the build tool

## 🆘 Troubleshooting

### Common Issues

**Backend not starting:**
- Ensure GROQ_API_KEY is set in `.env`
- Check that port 8000 is available
- Verify Python dependencies are installed

**Frontend not connecting:**
- Confirm backend is running on port 8000
- Check VITE_API_URL in frontend `.env`
- Verify CORS configuration allows your frontend origin

**Translation failing:**
- Validate your GROQ API key is correct and active
- Check network connectivity
- Review backend logs for error details

For additional support, please open an issue on GitHub.