# Lite-Deck 🎮

A streamdeck-style web application for CS2 (Counter-Strike 2) with a glassmorphism UI and FastAPI backend.

## Features

- 🎯 **16 Customizable Buttons** - 4x4 grid layout optimized for mobile browsers
- 🔑 **CS2-Safe Key Bindings** - Uses unused keys that don't conflict with CS2 defaults
- 🎨 **Glassmorphism UI** - Dark mode with neon green "ocdev" branding
- 📱 **Mobile-Optimized** - Touch-friendly design for smartphone browsers
- 🔒 **Toggle Lock** - Global switch to enable/disable all buttons
- ⚙️ **Easy Customization** - Edit `config.json` to change button labels and icons

## Installation

### Prerequisites
- Python 3.8 or higher
- Windows (required for pynput keyboard simulation)

### Setup

1. **Clone or navigate to the project:**
   ```bash
   cd lite-deck
   ```

2. **Create a virtual environment:**
   ```bash
   python -m venv venv
   ```

3. **Activate the virtual environment:**
   ```bash
   venv\Scripts\activate
   ```

4. **Install dependencies:**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

## Usage

### Running the Server

⚠️ **IMPORTANT:** The server must be run as **Administrator** (pynput requires elevated privileges to simulate keypresses).

1. **Right-click Command Prompt or PowerShell → "Run as Administrator"**

2. **Navigate to the backend directory:**
   ```bash
   cd c:\Users\Suhag\Desktop\CS\lite-deck\backend
   ```

3. **Activate the virtual environment:**
   ```bash
   ..\venv\Scripts\activate
   ```

4. **Run the server:**
   ```bash
   python main.py
   ```

5. **Open in your browser:**
   - On PC: http://127.0.0.1:8000
   - On smartphone (same network): http://[YOUR-PC-IP]:8000

### Using on Mobile

1. **Find your PC's IP address:**
   ```bash
   ipconfig
   ```
   Look for "IPv4 Address" (e.g., 192.168.1.100)

2. **On your smartphone, navigate to:**
   ```
   http://192.168.1.100:8000
   ```

3. **Add to home screen** for quick access (iOS/Android)

## Configuration

Edit `frontend/config.json` to customize buttons:

```json
{
  "buttons": [
    {
      "id": 1,
      "label": "Buy Menu",
      "icon": "💰",
      "key": "kp_ins"
    }
  ]
}
```

### Available Keys (CS2-Safe)

- `kp_ins`, `kp_del`, `kp_end`, `kp_downarrow`, `kp_pgdn`
- `kp_leftarrow`, `kp_5`, `kp_rightarrow`
- `kp_home`, `kp_uparrow`, `kp_pgup`
- `f13`, `f14`, `f15`, `f16`, `f17`

## Project Structure

```
lite-deck/
├── backend/
│   ├── main.py              # FastAPI server
│   ├── requirements.txt     # Python dependencies
│   └── __init__.py
├── frontend/
│   ├── index.html          # Main UI
│   ├── styles.css          # Glassmorphism styles
│   ├── script.js           # Button logic
│   └── config.json         # Button mappings
├── .gitignore
└── README.md
```

## Built With

- **Backend:** FastAPI, pynput, uvicorn
- **Frontend:** Vanilla HTML/CSS/JavaScript
- **Design:** Glassmorphism with neon green accents

---

**ocdev** - Premium web development
