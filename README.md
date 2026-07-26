# AeroRoll - Premium 3D Dice Roller

AeroRoll is a beautifully designed, highly interactive **3D Dice Roller** web application built using modern web standards (vanilla HTML5, CSS3, and JavaScript). The application functions completely client-side without any backend dependencies or external asset requirements.

---

## 🚀 Features

*   **Tactile 3D Cube Rotation:** Realistic 3D rotational mechanics leveraging CSS 3D transforms (`preserve-3d`, `perspective`), cubic-bezier velocity curves, and randomized angular offsets for a natural physics roll.
*   **Procedural Audio Synthesis:** Real-time synthesized dice clatters and impact sounds using the **Web Audio API** (`AudioContext`, `OscillatorNode`, and `GainNode`), requiring no audio files to load.
*   **Live Roll History:** A vertical history log tracking chronological roll values, individual die numbers, and cumulative sum values.
*   **Distribution Statistics:** Dynamic session statistics detailing total roll count, run-time averages, and percentage distribution bar charts for each face (1-6).
*   **Multiple Themes:**
    *   **Midnight Neon (Default):** Cyberpunk layout with hot pink/cyan neon glows over dark glassmorphism backdrops.
    *   **Obsidian Gold:** Sleek luxury black and carbon layout with gold accents and polished gold pips.
    *   **Retro Arcade:** Pixelated 8-bit styling with high-contrast lime green borders and retro arcade text.
    *   **Cyber Mint:** High-tech mint-green and electric lime styling over deep forest slate backgrounds.
    *   **Arctic Ice:** Crisp glacier-blue and white frosted theme with cold ice glow.
    *   **Solar Flare:** Volcanic magma layout with bright blazing orange/yellow solar fire.
    *   **Crimson Rose:** Deep ruby red rose theme with soft pink accents.
    *   **Deep Ocean:** Dark indigo marine theme with sapphire blue and emerald green highlights.
    *   **Amethyst Purple:** Royal velvet purple theme with bright amethyst glowing accents.
*   **Persistent State:** LocalStorage implementation automatically preserves your history, distribution counts, audio preferences, and theme choices across browser sessions.
*   **Accessibility & Controls:** Roll dice by clicking the main button, clicking the dice directly, or pressing the `Spacebar` or `R` key on your keyboard. Fully responsive layout scales seamlessly from mobile screens to 4K displays.

---

## 📂 Project Structure

```bash
├── index.html   # Main structure, semantic wrappers, & inline SVGs
├── styles.css   # Theme configurations, Glassmorphism styles, & 3D space transforms
├── app.js       # Audio synthesis, 3D math logic, and state calculators
└── .gitignore   # Ignores system junk, local node modules, and IDE logs
```

---

## 🛠️ How to Run

Since AeroRoll is built using pure frontend technologies, it can be launched instantly without build steps or installation processes.

### Option 1: Direct File Launch
Double-click `index.html` to open the application directly in any modern web browser.

### Option 2: Local Web Server (Recommended)
Running through a local web server ensures Web Audio API permissions initialize smoothly in strict browser sandboxes.

**Using Python (3+):**
```bash
python -m http.server 8080
```
Open `http://localhost:8080` in your browser.

**Using Node.js (`http-server`):**
```bash
npx http-server -p 8080
```
Open `http://localhost:8080` in your browser.

---

## ⚙️ Customization Guidelines

### Adding Custom Themes
You can add custom color palettes by defining a new class structure in `styles.css`. Create a `.theme-[name]` selector and specify the color variables:

```css
.theme-custom {
  --bg-gradient-start: #color;
  --bg-gradient-end: #color;
  --panel-bg: rgba(...);
  --panel-border: rgba(...);
  --text-primary: #color;
  --text-secondary: #color;
  --primary-color: #color;
  --dice-bg: #color;
  --dice-border: #color;
  --pip-color: #color;
}
```
Then insert a button targeting this theme in the `#theme-control` container inside `index.html`. The dynamic JS selectors will configure the rest automatically!
qsqsqs