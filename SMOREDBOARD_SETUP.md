# Smoredboard + Lite-Deck Setup Guide 🎵

Complete step-by-step guide to use **Lite-Deck** with **Smoredboard** (Steam soundboard app).

---

## What is Smoredboard?

**Smoredboard** is a free soundboard app on Steam that lets you play sound effects through your microphone in games, Discord, etc. It supports hotkeys, which makes it perfect for Lite-Deck!

**Steam Store:** [Download Smoredboard](https://store.steampowered.com/app/1129030/Smoredboard/)

---

## Step 1: Install & Launch Smoredboard

1. **Download from Steam:**
   - Open Steam → Search "Smoredboard" → Install (it's free!)

2. **Launch as Administrator:**
   - Right-click Smoredboard in Steam → Properties → Set Launch Options
   - Add: `--administrator` (or launch Steam as admin)
   - **Important:** Hotkeys won't work without admin privileges!

3. **First Launch:**
   - Open Smoredboard
   - You'll see the main interface with sound slots

---

## Step 2: Import Your Meme Sounds

1. **Download sound files** (MP3/WAV):
   - MyInstants.com
   - YouTube (use a converter)
   - Reddit soundboard communities

2. **Add to Smoredboard:**
   - Click the **"+"** button to add a new sound
   - Browse to your sound file
   - Repeat for all your sounds

3. **Organize sounds** (optional):
   - Create categories/folders
   - Name them clearly (you'll match these to Lite-Deck buttons)

---

## Step 3: Configure Hotkeys in Smoredboard

This is the **most important step** - assign hotkeys to match Lite-Deck buttons!

### How to Set Hotkeys:

1. **Open Smoredboard Settings:**
   - Click the gear icon (⚙️) in Smoredboard

2. **Navigate to Keybinds:**
   - Go to the **"Keybinds"** tab

3. **Enable Keybinds Toggle:**
   - Make sure the **keybinds toggle** in the bottom left is **ON** (green)
   - Without this, hotkeys won't work!

4. **Assign Each Sound:**
   - Click on a sound in Smoredboard
   - Click the **keybinds box** that appears
   - Press the key you want (e.g., **F1**)
   - Repeat for all sounds

### Recommended Mapping (Match with Lite-Deck):

| Sound Name | Hotkey | Lite-Deck Button |
|------------|--------|------------------|
| Bruh.mp3 | **F1** | Button 1 |
| VineBoom.mp3 | **F2** | Button 2 |
| Nope.mp3 | **F3** | Button 3 |
| Yeet.mp3 | **F4** | Button 4 |
| Oof.mp3 | **F5** | Button 5 |
| MLGHorn.mp3 | **F6** | Button 6 |
| SadViolin.mp3 | **F7** | Button 7 |
| Wow.mp3 | **F8** | Button 8 |
| ToBeContinued.mp3 | **F9** | Button 9 |
| FBIOpenUp.mp3 | **F10** | Button 10 |
| WindowsXP.mp3 | **F11** | Button 11 |
| *(Stop All)* | **F12** | Button 12 |

**For buttons 13-16**, use:
- Button 13: **Insert** (kp_ins)
- Button 14: **Delete** (kp_del)
- Button 15: **End** (kp_end)
- Button 16: **Down Arrow** (kp_downarrow)

---

## Step 4: Set "Stop All Sounds" Hotkey

1. **In Smoredboard Settings → Keybinds:**
   - Find **"Stop All Sounds"** option
   - Click the keybinds box
   - Press **F12**

2. **This is useful** to instantly stop all sounds if things get chaotic!

---

## Step 5: Configure Lite-Deck Config

Now match your Lite-Deck config to your Smoredboard sounds:

Edit **`c:\Users\Suhag\Desktop\CS\lite-deck\frontend\config.json`**:

```json
{
  "buttons": [
    {
      "id": 1,
      "label": "Bruh",
      "icon": "😑",
      "key": "f1"
    },
    {
      "id": 2,
      "label": "Vine Boom",
      "icon": "💥",
      "key": "f2"
    },
    {
      "id": 3,
      "label": "Nope",
      "icon": "🙅",
      "key": "f3"
    }
    // ... continue for all 16 buttons
  ]
}
```

**Key points:**
- **label**: Match your actual sound names
- **icon**: Choose fun emojis
- **key**: MUST match Smoredboard hotkey exactly

---

## Step 6: Test the Setup

### Test Locally First:

1. **Open Smoredboard** (make sure it's running as admin!)

2. **Start Lite-Deck Server:**
   ```powershell
   cd c:\Users\Suhag\Desktop\CS\lite-deck\backend
   ..\venv\Scripts\activate
   python main.py
   ```

3. **Open browser on PC:**
   - Go to `http://127.0.0.1:8000`

4. **Test each button:**
   - Click Button 1 → Should play your F1 sound
   - Click Button 2 → Should play your F2 sound
   - etc.

5. **Troubleshooting if not working:**
   - ✅ Is Smoredboard running?
   - ✅ Is keybinds toggle ON (bottom left)?
   - ✅ Is Smoredboard running as Admin?
   - ✅ Do hotkeys match exactly (F1 = f1)?
   - ✅ Is Lite-Deck server running as Admin?

---

## Step 7: Connect Your Phone

Once local testing works:

1. **Find your PC IP:**
   - Server shows it: `http://192.168.X.X:8000`

2. **On your phone's browser:**
   - Go to that IP address
   - Bookmark it or add to home screen

3. **Test from phone:**
   - Make sure Smoredboard is running on PC
   - Tap buttons on phone
   - Sounds should play! 🎉

---

## Step 8: Using in Discord/Games

### To play sounds through mic in Discord/games:

1. **Set up Virtual Audio Cable** (if not already done):
   - Download VB-Audio Virtual Cable
   - Install it

2. **Configure Smoredboard Audio:**
   - In Smoredboard settings → **Audio**
   - Set **Playback Device** to "CABLE Input"
   - Set **Output Device** to your headphones/speakers

3. **Configure Discord/Game:**
   - Set microphone input to "CABLE Output"
   - Now sounds play through your mic!

4. **Push to Talk** (optional):
   - In Smoredboard, enable "Push to Talk" mode
   - Set a PTT key (e.g., Ctrl)
   - Sounds only play when PTT is held

---

## Tips & Tricks

### Volume Control

- **In Smoredboard:** Each sound has individual volume sliders
- **Master Volume:** Control overall soundboard volume
- **Normalize Sounds:** Use audio editing software to normalize all sounds to same volume

### Organizing Sounds

- Create **folders/categories** in Smoredboard:
  - Memes
  - Reactions
  - Music
  - Sound Effects

- This keeps your soundboard organized as you add more sounds!

### Multiple Profiles

- Smoredboard supports multiple profiles
- Create different profiles for:
  - Gaming
  - Streaming
  - Discord calls
- Each profile can have different sounds and hotkeys

### Global Hotkeys

- Enable **"Global Hotkeys"** in Smoredboard settings
- This lets hotkeys work even when Smoredboard isn't focused
- Essential for using with Lite-Deck!

---

## Troubleshooting

### Hotkeys Not Working

**Problem:** Buttons press but no sound plays

**Solutions:**
1. ✅ **Run Smoredboard as Administrator**
   - Right-click Steam → Run as Admin
   - Or add `--administrator` to launch options

2. ✅ **Check keybinds toggle** (bottom left of Smoredboard)
   - Must be ON (green)

3. ✅ **Verify hotkey assignments**
   - Click sound in Smoredboard
   - Check keybind matches Lite-Deck config

4. ✅ **Test manually**
   - Press F1 on keyboard
   - Does sound play? If no, it's a Smoredboard issue

### Sounds Playing on PC But Not Through Mic

**Problem:** You hear sounds but others don't

**Solutions:**
1. Install VB-Audio Virtual Cable
2. Set Smoredboard output to "CABLE Input"
3. Set Discord/game mic to "CABLE Output"
4. You may need to adjust audio routing

### Phone Can't Connect

**Problem:** Browser shows error on phone

**Solutions:**
1. Check both devices on same WiFi
2. Allow Python through Windows Firewall
3. Use IP shown by Lite-Deck server (not 127.0.0.1)

---

## Quick Reference Card

**Smoredboard Setup:**
- ✅ Run as Administrator
- ✅ Keybinds toggle ON
- ✅ Assign F1-F12 to your sounds
- ✅ Enable Global Hotkeys

**Lite-Deck Setup:**
- ✅ Server running as Administrator
- ✅ Config keys match Smoredboard
- ✅ Phone on same WiFi

**Audio Routing (for mic playback):**
- ✅ VB-Cable installed
- ✅ Smoredboard → CABLE Input
- ✅ Discord/Game Mic → CABLE Output

---

## Example Complete Setup

Here's a full working example:

### Smoredboard Sounds & Hotkeys:
1. Bruh.mp3 → F1
2. VineBoom.mp3 → F2
3. Emotional_Damage.mp3 → F3
4. Among_Us_Role_Reveal.mp3 → F4
5. Oof_Minecraft.mp3 → F5
6. MLG_Airhorn.mp3 → F6
7. Sad_Violin.mp3 → F7
8. Owen_Wilson_Wow.mp3 → F8
9. To_Be_Continued.mp3 → F9
10. FBI_Open_Up.mp3 → F10
11. Windows_XP_Shutdown.mp3 → F11
12. *Stop All Sounds* → F12

### Lite-Deck config.json:
```json
{
  "buttons": [
    {"id": 1, "label": "Bruh", "icon": "😑", "key": "f1"},
    {"id": 2, "label": "Vine Boom", "icon": "💥", "key": "f2"},
    {"id": 3, "label": "Emotional Damage", "icon": "💔", "key": "f3"},
    {"id": 4, "label": "Among Us", "icon": "📮", "key": "f4"},
    {"id": 5, "label": "Oof", "icon": "😵", "key": "f5"},
    {"id": 6, "label": "MLG", "icon": "📯", "key": "f6"},
    {"id": 7, "label": "Sad Violin", "icon": "🎻", "key": "f7"},
    {"id": 8, "label": "Wow", "icon": "😮", "key": "f8"},
    {"id": 9, "label": "To Be Continued", "icon": "⏭️", "key": "f9"},
    {"id": 10, "label": "FBI", "icon": "🚔", "key": "f10"},
    {"id": 11, "label": "Windows XP", "icon": "💻", "key": "f11"},
    {"id": 12, "label": "Stop All", "icon": "🛑", "key": "f12"}
  ]
}
```

---

**You're all set!** 🎉

Now you can trigger Smoredboard sounds from your phone using Lite-Deck!

---

**Made with 💚 by ocdev**
