from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
import uvicorn
import os

# Create FastAPI app instance
app = FastAPI(title="Voice Agent Backend", version="1.0.0")

# Mount static files directory for CSS, JS, images, etc.
if not os.path.exists("static"):
    os.makedirs("static")
app.mount("/static", StaticFiles(directory="static"), name="static")

# Setup templates directory for HTML files
if not os.path.exists("templates"):
    os.makedirs("templates")
templates = Jinja2Templates(directory="templates")

@app.get("/", response_class=HTMLResponse)
async def read_root(request: Request):
    """Serve the main index.html page"""
    return templates.TemplateResponse("index.html", {"request": request})

@app.get("/api/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "message": "FastAPI backend is running!"}

@app.get("/api/voice/status")
async def voice_status():
    """Voice agent status endpoint"""
    return {
        "voice_agent": "ready",
        "features": [
            "FastAPI backend serving static files",
            "Clean and responsive HTML/CSS UI",
            "Functional button with JS interaction",
            "Ready for voice capture next!"
        ]
    }

@app.post("/api/voice/process")
async def process_voice(data: dict):
    """Process voice data (placeholder for future implementation)"""
    return {
        "message": "Voice processing endpoint ready",
        "received_data": data,
        "status": "processing"
    }

if __name__ == "__main__":
    print("🚀 Starting FastAPI Voice Agent Backend...")
    print("📁 Make sure to create 'templates' and 'static' directories")
    print("🌐 Visit http://localhost:8000 to see your app")
    
    uvicorn.run(
        "main:app", 
        host="0.0.0.0", 
        port=8000, 
        reload=True,
        log_level="info"
    )