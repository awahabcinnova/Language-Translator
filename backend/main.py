from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
from groq import Groq
import os

load_dotenv()

api_key = os.getenv("GROQ_API_KEY")
if not api_key:
    raise RuntimeError("GROQ_API_KEY is not set")

client = Groq(api_key=api_key)

app = FastAPI(
    title="AI Language Translation API",
    description="A language transletor API",
)

allowed_origins = os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class TranslationRequest(BaseModel):
    text: str
    source_lang: str = "English"
    target_lang: str


class TranslationResponse(BaseModel):
    translated_text: str
    source_lang: str
    target_lang: str


@app.post("/translate", response_model=TranslationResponse)
def translate(req: TranslationRequest):
    try:
        model_name = os.getenv("MODEL_NAME", "openai/gpt-oss-120b")

        completion = client.chat.completions.create(
            model=model_name,
            messages=[
                {"role": "system", "content": "You are a professional translator."},
                {
                    "role": "user",
                    "content": f"Translate from {req.source_lang} to {req.target_lang}:\n\n{req.text}"
                }
            ],
            temperature=0.3,
            max_tokens=1000,
        )

        return TranslationResponse(
            translated_text=completion.choices[0].message.content.strip(),
            source_lang=req.source_lang,
            target_lang=req.target_lang,
        )

    except Exception as e:
        print("ERROR:", e)
        raise HTTPException(status_code=500, detail="Translation failed")


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        port=8000,
        log_level="info"
    )
