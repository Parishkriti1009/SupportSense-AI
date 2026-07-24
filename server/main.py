from fastapi import FastAPI

from routes.auth import router as auth_router
from routes.chat import router as chat_router

app = FastAPI(
    title="SupportSense AI API",
    version="1.0.0",
    description="Backend API for SupportSense AI"
)

# Register Routes
app.include_router(auth_router)
app.include_router(chat_router)

@app.get("/")
def root():
    return {
        "message": "SupportSense AI Backend Running"
    }