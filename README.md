# Lite-Deck 🎵

A lightweight mobile soundboard controller - trigger meme sounds from your phone! Perfect alternative to paid apps like Soundbar and heavy apps like TouchPortal.

## Features

- 🎵 **16 Soundboard Buttons** - Control your PC soundboard from your phone
- 📱 **Mobile-Optimized** - Beautiful glassmorphism UI designed for smartphones
- 🎨 **Customizable** - Easy JSON config for all your favorite meme sounds
- 🔒 **Toggle Lock** - Prevent accidental sound triggers
- 🚀 **Lightweight** - Way lighter than TouchPortal, completely free
- 💚 **ocdev Branding** - Premium dark mode with neon green accents

## Use Case

This app lets you trigger **soundboard hotkeys from your phone**! Works with:
- **Soundboard** (Windows app - free)
- **EXP Soundboard**
- **JN Soundboard**
- **Any soundboard app that supports hotkeys**

## Installation & Setup

### Step 1: Install Python Dependencies

1. **Navigate to the project:**
   ```bash
   cd lite-deck
   ```

2. **Create virtual environment:**
   ```bash
   python -m venv venv
   ```

3. **Activate virtual environment:**
   ```bash
   venv\Scripts\activate
   ```

4. **Install dependencies:**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

### Step 2: Set Up Your Soundboard App

**Example with "Soundboard" app (Windows):**

1. **Download Soundboard** from Microsoft Store or get any free soundboard app
2. **Import your meme sounds** (MP3/WAV files)
3. **Assign hotkeys in the soundboard app** to match lit-deck buttons:
   - Sound 1 → Hotkey: **F1** (matches "Bruh" button)
   - Sound 2 → Hotkey: **F2** (matches "Vine Boom" button)
   - Sound 3 → Hotkey: **F3** (matches "Nope" button)
   - ... and so on

4. **Current button mappings** in `config.json`:
   - Buttons 1-12 use **F1 through F12**
   - Buttons 13-16 use **Numpad Insert, Delete, End, Down**

### Step 3: Customize Your Buttons

Edit `frontend/config.json` to match your sounds:

```json
{
  "id": 1,
  "label": "Your Sound Name",
  "icon": "🔊",
  "key": "f1"
}
```

- **label**: Name shown on button (keep short!)
- **icon**: Emoji or image path
- **key**: Must match the hotkey in your soundboard app

**Available keys:** `f1` through `f12`, `kp_ins`, `kp_del`, `kp_end`, `kp_downarrow`, etc.

## Usage

### Running the Server

⚠️ **MUST run as Administrator** (required for keyboard simulation)

1. **Open PowerShell as Administrator**

2. **Navigate and activate:**
   ```powershell
   cd c:\Users\Suhag\Desktop\CS\lite-deck\backend
   ..\venv\Scripts\activate
   ```

3. **Start server:**
   ```powershell
   python main.py
   ```

4. **Note the URLs shown:**
   ```
   📱 Access URLs:
      On this PC:      http://127.0.0.1:8000
      On your phone:   http://192.168.X.X:8000
   ```

### Accessing from Phone

1. **Make sure phone and PC are on same WiFi**

2. **Open browser on phone** and go to the IP shown by the server

3. **Add to home screen** for quick access:
   - **iOS Safari:** Tap Share → Add to Home Screen
   - **Android Chrome:** Tap ⋮ → Add to Home Screen

4. **Open your soundboard app on PC**

5. **Tap buttons on phone** → sounds play on PC! 🎉

## How It Works

```
[Phone Browser] → [FastAPI Server] → [Keyboard Simulation] → [Soundboard App]
     (Tap F1)         (Receives)         (Presses F1)           (Plays Sound)
```

1. You tap a button on your phone
2. Lite-deck server simulates the hotkey press
3. Your soundboard app detects the hotkey
4. Sound plays! 🔊

## Customization Examples

### Popular Meme Sounds Setup

```json
{
  "buttons": [
    {"id": 1, "label": "Bruh", "icon": "😑", "key": "f1"},
    {"id": 2, "label": "Vine Boom", "icon": "💥", "key": "f2"},
    {"id": 3, "label": "Nope", "icon": "🙅", "key": "f3"},
    {"id": 4, "label": "Among Us", "icon": "🔪", "key": "f4"},
    {"id": 5, "label": "Oof", "icon": "😵", "key": "f5"},
    {"id": 6, "label": "Bonk", "icon": "🔨", "key": "f6"}
  ]
}
```

### Reaction Sounds

```json
{"id": 1, "label": "Wow", "icon": "😮", "key": "f1"},
{"id": 2, "label": "Laugh", "icon": "😂", "key": "f2"},
{"id": 3, "label": "Applause", "icon": "👏", "key": "f3"},
{"id": 4, "label": "Crickets", "icon": "🦗", "key": "f4"}
```

## Troubleshooting

### Phone can't connect
- Make sure PC firewall allows Python (allow when prompted)
- Verify both devices on same WiFi network
- Try disabling Windows Firewall temporarily to test

### Sounds not playing
- Make sure soundboard app is running
- Check hotkeys in soundboard match lite-deck config
- Verify server is running as Administrator

### Keys not working
- Run PowerShell/server as **Administrator**
- Soundboard app must be in focus or set to global hotkeys

## Project Structure

```
lite-deck/
├── backend/
│   ├── main.py              # FastAPI server
│   ├── requirements.txt     # Dependencies
│   └── __init__.py
├── frontend/
│   ├── index.html          # UI
│   ├── styles.css          # Glassmorphism theme
│   ├── script.js           # Button logic
│   └── config.json         # YOUR SOUNDBOARD BUTTONS
├── .gitignore
└── README.md
```

## Tech Stack

- **Backend:** FastAPI + pynput (keyboard simulation)
- **Frontend:** Vanilla HTML/CSS/JS (no build step!)
- **Design:** Glassmorphism dark mode + neon green accents

---

**Made with 💚 by ocdev** - Because soundboards shouldn't cost money or kill your RAM!

