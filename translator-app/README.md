# Simple Translator App

A modern, responsive translation application built with React and integrated with an AI translation backend.

## 🌟 Features

### User Interface
- **Dual Card Layout**: Intuitive side-by-side design for input and output
- **Multiple Languages**: Support for 11+ languages including English, Urdu, Spanish, French, German, and more
- **Smart Input Management**: 800-character limit with real-time feedback
- **Visual Feedback**: Dynamic character counting and limit warnings
- **Dark Theme**: Sleek black and green UI with modern aesthetics
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

### Functionality
- **AI-Powered Translation**: High-quality translations via GROQ API integration
- **Real-time Updates**: Instant character counting as you type
- **Smart Warnings**: Visual indicators for approaching character limits
- **Easy Copy**: One-click text copying for both input and output

## 🛠️ Tech Stack

### Core Technologies
- **[React](https://react.dev)**: Modern JavaScript library for building user interfaces
- **[Vite](https://vitejs.dev)**: Next-generation frontend tooling
- **[CSS3](https://developer.mozilla.org/en-US/docs/Web/CSS)**: Modern styling with Flexbox and custom properties

### Backend Integration
- **[FastAPI](https://fastapi.tiangolo.com)**: High-performance backend API
- **[GROQ AI](https://groq.com)**: Advanced language translation service

### Development Tools
- **ESLint**: Code quality and consistency
- **NPM**: Package management

## 🚀 Installation

### Prerequisites

- **Node.js**: v18 or higher ([Download](https://nodejs.org))
- **Python**: v3.8 or higher (for backend)
- **GROQ API Key**: From [console.groq.com](https://console.groq.com)

> **Note**: The backend must be running separately. See backend README for setup instructions.

### Frontend Setup

```bash
# Clone the repository
git clone <repository-url>
cd translator-app

# Install dependencies
npm install

# Create environment file
cp .env.example .env  # or create .env manually

# Configure API URL in .env
# VITE_API_URL=http://localhost:8000

# Start development server
npm run dev
```

The frontend will be available at: `http://localhost:5173`
### Backend Setup (Separate Service)

> **Important**: The backend runs as a separate service. Please refer to the [backend README](../backend/README.md) for complete setup instructions.

Quick backend setup:

```bash
# Navigate to backend directory
cd ../backend

# Install Python dependencies
pip install -r requirements.txt

# Create and configure .env file
echo "GROQ_API_KEY=your_api_key_here" > .env

# Start backend server
python main.py
```

Backend will be available at: `http://localhost:8000`

## 📖 Usage

### Basic Translation Workflow

1. **Select Languages**:
   - Choose source language from the left dropdown
   - Choose target language from the right dropdown

2. **Enter Text**:
   - Type or paste text in the input area
   - Monitor character count (max 800 characters)
   - Receive visual warnings at 750+ characters

3. **Translate**:
   - Click the "Translate" button
   - View results in the right card

4. **Manage Results**:
   - Copy translated text with one click
   - Modify input text for re-translation

### Character Limit System

- **Normal**: 0-749 characters (white text)
- **Warning**: 750-799 characters (yellow text + warning message)
- **Limit Reached**: 800 characters (red text + "Limit reached!" message)

## 📁 Project Structure

```
translator-app/
├── src/
│   ├── App.jsx          # Main application component
│   ├── App.css          # Application styling
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── public/              # Static assets
├── package.json         # NPM dependencies and scripts
├── package-lock.json    # Dependency lock file
├── .env                 # Environment variables (gitignored)
├── .env.example         # Environment template
├── vite.config.js       # Vite configuration
├── eslint.config.js     # ESLint configuration
├── README.md            # This documentation
└── node_modules/        # Installed dependencies (gitignored)
```

## 📡 API Integration

### Backend Endpoints

The frontend communicates with the following backend endpoints:

#### POST `/translate`

**Purpose**: Translate text between languages

**Request**:
```json
{
  "text": "Hello world",
  "source_lang": "English",
  "target_lang": "Spanish"
}
```

**Response**:
```json
{
  "translated_text": "Hola mundo",
  "source_lang": "English",
  "target_lang": "Spanish"
}
```

> **Note**: See [backend documentation](../backend/README.md) for complete API reference.

## 🎨 Styling & Design

### Color Scheme

- **Background**: Deep black (`#000000`)
- **Text**: Clean white (`#ffffff`)
- **Accents**: Vibrant green (`#00ff00`)
- **Cards**: Semi-transparent with glass effect
- **Warnings**: Yellow (`#ffff00`) and red (`#ff0000`)

### Layout Features

- **Desktop**: Side-by-side card layout
- **Mobile**: Stacked cards for optimal screen usage
- **Glassmorphism**: Frosted glass effect on cards
- **Responsive Breakpoints**: Adapts to all screen sizes
- **Smooth Transitions**: Animated interactions

### CSS Architecture

- **Custom Properties**: Consistent theming variables
- **Flexbox**: Modern layout system
- **Mobile-first**: Responsive design approach

## ⚡ Performance & Limits

### Character Limit System

**Why 800 characters?**
- Ensures optimal translation quality
- Maintains fast API response times
- Provides better user experience
- Aligns with API token limitations

### Visual Feedback System

| Character Count | Visual State | Message |
|----------------|--------------|---------|
| 0-749 | White text | Normal counting |
| 750-799 | Yellow text | "Approaching limit!" |
| 800 | Red text | "Limit reached!" |

### Performance Optimization

- **Debounced Requests**: Prevents excessive API calls
- **Client-side Validation**: Immediate feedback without server roundtrip
- **Efficient Rendering**: Optimized React component updates
- **Lazy Loading**: Components loaded only when needed

## ⚙️ Environment Variables

Create a `.env` file in the project root:

```env
# Backend API URL
VITE_API_URL=http://localhost:8000

# Optional: Production API URL
# VITE_API_URL=https://your-api-domain.com
```

> **Note**: For backend environment variables, see the [backend README](../backend/README.md).
## 🆘 Troubleshooting

### Common Issues

#### Translation Not Working

**Problem**: Translation button doesn't produce results

**Solutions**:
1. ✅ Verify backend is running on `http://localhost:8000`
2. ✅ Check `VITE_API_URL` in frontend `.env`
3. ✅ Confirm backend API key is valid
4. ✅ Check browser console for network errors
5. ✅ Verify CORS configuration allows your frontend origin

#### Character Counter Issues

**Problem**: Character count not updating properly

**Solutions**:
1. ✅ Refresh the page
2. ✅ Check browser console for JavaScript errors
3. ✅ Clear browser cache

#### Styling Problems

**Problem**: Layout looks broken or styles aren't applied

**Solutions**:
1. ✅ Run `npm run dev` to start development server
2. ✅ Check for CSS loading errors in browser dev tools
3. ✅ Verify all dependencies are installed (`npm install`)

### Debug Information

Enable detailed logging by adding to your `.env`:
```env
VITE_DEBUG=true
```

Check browser console for detailed error messages and API responses.
## 📄 License

This project is open source and available under the [MIT License](../LICENSE).

See the root [LICENSE](../LICENSE) file for complete license details.

## 🙏 Acknowledgments

- [React Team](https://react.dev) for the amazing library
- [Vite Team](https://vitejs.dev) for the blazing-fast build tool
- [GROQ](https://groq.com) for the AI translation service
- All open-source contributors who made this project possible

---

*Built with ❤️ using modern web technologies*