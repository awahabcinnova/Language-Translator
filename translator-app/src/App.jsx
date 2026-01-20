import { useState } from 'react'
import './App.css'

function App() {
  const [sourceText, setSourceText] = useState('')
  const [translatedText, setTranslatedText] = useState('')
  const [sourceLanguage, setSourceLanguage] = useState('en')
  const [targetLanguage, setTargetLanguage] = useState('ur')

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'ur', name: 'Urdu' },
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'de', name: 'German' },
    { code: 'it', name: 'Italian' },
    { code: 'pt', name: 'Portuguese' },
    { code: 'ru', name: 'Russian' },
    { code: 'zh', name: 'Chinese' },
    { code: 'ja', name: 'Japanese' },
    { code: 'ko', name: 'Korean' }
  ]

  const translateText = async () => {
    if (!sourceText.trim()) {
      setTranslatedText('')
      return
    }

    try {
      const getSourceLanguageName = (code) => {
        const lang = languages.find(l => l.code === code);
        return lang ? lang.name : 'English';
      };

      const sourceLangName = getSourceLanguageName(sourceLanguage);
      const targetLangName = getSourceLanguageName(targetLanguage);

      const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:8000'}/translate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: sourceText,
          source_lang: sourceLangName,
          target_lang: targetLangName
        })
      });

      if (!response.ok) {
        throw new Error(`Translation failed with status ${response.status} `);
      }

      const data = await response.json();
      console.log(data);

      setTranslatedText(data.translated_text);
    } catch (error) {
      console.error('Translation error:', error);

      const translated = mockTranslations[sourceText] || sourceText.split('').reverse().join('');
      setTranslatedText(translated);
    }
  }

  const handleSourceTextChange = (e) => {
    const inputText = e.target.value;
    const charCount = inputText.length;

    if (charCount <= 800) {
      setSourceText(inputText);
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Simple Translator</h1>
        <p>Translate text between multiple languages instantly</p>
      </header>

      <main className="translator-container">
        <div className="card">
          <div className="card-header">
            <select
              value={sourceLanguage}
              onChange={(e) => setSourceLanguage(e.target.value)}
              className="language-select"
            >
              {languages.map(lang => (
                <option key={lang.code} value={lang.code}>{lang.name}</option>
              ))}
            </select>
          </div>
          <textarea
            value={sourceText}
            onChange={handleSourceTextChange}
            placeholder="Enter text to translate..."
            className="text-input"
          />
          <div className={`char - count ${sourceText.length >= 750 ? 'warning' : ''} `}>
            {sourceText.length}/800 characters
            {(() => {
              const charCount = sourceText.length;
              if (charCount >= 800) return ' - Limit reached!';
              if (charCount >= 750) return ' - Approaching limit!';
              return '';
            })()}
          </div>
        </div>

        <div className="translate-button-container">
          <button
            onClick={translateText}
            className="translate-button"
          >
            Translate
          </button>
        </div>

        <div className="card">
          <div className="card-header">
            <select
              value={targetLanguage}
              onChange={(e) => setTargetLanguage(e.target.value)}
              className="language-select"
            >
              {languages.map(lang => (
                <option key={lang.code} value={lang.code}>{lang.name}</option>
              ))}
            </select>

          </div>
          <div className="text-output">
            {translatedText || 'Translation will appear here...'}
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
