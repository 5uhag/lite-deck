from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pynput.keyboard import Controller, Key
import logging
from pathlib import Path

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize FastAPI app
app = FastAPI(title="Lite-Deck", description="Streamdeck-style keyboard controller for CS2")

# Add CORS middleware for local development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for local use
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global state
is_active = True
keyboard = Controller()

# Key mapping from config key names to pynput keys
KEY_MAP = {
    # Function keys F1-F12 (commonly used for soundboards)
    "f1": Key.f1,
    "f2": Key.f2,
    "f3": Key.f3,
    "f4": Key.f4,
    "f5": Key.f5,
    "f6": Key.f6,
    "f7": Key.f7,
    "f8": Key.f8,
    "f9": Key.f9,
    "f10": Key.f10,
    "f11": Key.f11,
    "f12": Key.f12,
    # Function keys F13-F17
    "f13": Key.f13,
    "f14": Key.f14,
    "f15": Key.f15,
    "f16": Key.f16,
    "f17": Key.f17,
    # Numpad keys when NumLock is OFF
    "kp_ins": Key.insert,
    "kp_del": Key.delete,
    "kp_end": Key.end,
    "kp_downarrow": Key.down,
    "kp_pgdn": Key.page_down,
    "kp_leftarrow": Key.left,
    "kp_5": "5",  # Numpad 5 (no special Key)
    "kp_rightarrow": Key.right,
    "kp_home": Key.home,
    "kp_uparrow": Key.up,
    "kp_pgup": Key.page_up,
}


@app.get("/")
async def read_root():
    """Serve the main HTML file"""
    frontend_path = Path(__file__).parent.parent / "frontend" / "index.html"
    if not frontend_path.exists():
        raise HTTPException(status_code=404, detail="Frontend not found")
    return FileResponse(frontend_path)


@app.post("/toggle")
async def toggle_active():
    """Toggle the active state on/off"""
    global is_active
    is_active = not is_active
    logger.info(f"Toggle state changed: {'Active' if is_active else 'Inactive'}")
    return {"active": is_active, "message": f"Lite-Deck is now {'active' if is_active else 'inactive'}"}


@app.get("/status")
async def get_status():
    """Get current active state"""
    return {"active": is_active}


@app.post("/press/{key}")
async def press_key(key: str):
    """Simulate a keypress if active"""
    if not is_active:
        raise HTTPException(status_code=403, detail="Lite-Deck is currently inactive")
    
    # Normalize key name to lowercase
    key = key.lower()
    
    if key not in KEY_MAP:
        raise HTTPException(status_code=400, detail=f"Unknown key: {key}")
    
    try:
        mapped_key = KEY_MAP[key]
        
        # Press and release the key
        keyboard.press(mapped_key)
        keyboard.release(mapped_key)
        
        logger.info(f"Key pressed: {key}")
        return {"success": True, "key": key, "message": f"Pressed {key}"}
    
    except Exception as e:
        logger.error(f"Error pressing key {key}: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Failed to press key: {str(e)}")


# Mount static files (CSS, JS, config.json)
app.mount("/static", StaticFiles(directory=str(Path(__file__).parent.parent / "frontend")), name="static")


if __name__ == "__main__":
    import uvicorn
    import socket
    
    # Get local IP address
    hostname = socket.gethostname()
    local_ip = socket.gethostbyname(hostname)
    
    print("\n" + "="*60)
    print("🎵 LITE-DECK SOUNDBOARD CONTROLLER")
    print("="*60)
    print("⚠️  IMPORTANT: Run this server as ADMINISTRATOR")
    print("   (pynput requires elevated privileges to simulate keypresses)")
    print("\n📱 Access URLs:")
    print(f"   On this PC:      http://127.0.0.1:8000")
    print(f"   On your phone:   http://{local_ip}:8000")
    print("\n🔊 Use with Soundboard apps (Soundboard, EXP Soundboard, etc.)")
    print("   Set your soundboard hotkeys to match the button keys!")
    print("="*60 + "\n")
    
    uvicorn.run(app, host="0.0.0.0", port=8000, log_level="info")
