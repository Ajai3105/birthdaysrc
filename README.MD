# A Birthday Surprise 🎂🎁

## About
An interactive, multi-scene birthday surprise web experience built with custom animations, canvas effects, background music, photo memories, scratch-off coupons, and a heartfelt envelope letter.

## Technologies Used
- **HTML5** (Semantic structure & Canvas elements)
- **CSS3** (Custom themes, animations, responsive layout)
- **Vanilla JavaScript** (Interactive scenes, canvas particle/tree/confetti effects, audio control, and configuration)
- **Google Fonts** (`Caveat`, `Cormorant Garamond`, `Plus Jakarta Sans`)

## Interactive Scenes & Features
- **Floral Bokeh Intro & Gift Box Unwrap** — Animated pastel intro leading to a gift box reveal with background music toggle.
- **Cupid Bow & Heart** — Drag-and-release interactive SVG bow and arrow mini-game.
- **Birthday Splash & Blooming Heart Tree** — Crimson reveal splash and an animated heart-balloon tree canvas.
- **Interactive Birthday Cake** — Layered cake assembly with a glowing candle flame.
- **5 Glowing Sky Lanterns** — Tap each lantern to light it up and unlock a memory photo and quote.
- **Multi-Photo Wall (Filmstrip Collage)** — Scrolling photo collage with a tap-to-zoom lightbox.
- **Walk Down Memory Lane** — Swipeable/navigable Polaroid memory carousel.
- **Scratch-Off Birthday Coupons** — Interactive gold scratch cards revealing custom birthday gifts.
- **Envelope & Handwritten Letter** — Wax-sealed envelope that opens to reveal a personalized birthday letter.
- **Grand Finale** — Confetti celebration with a replay option.

## Project Structure
- `index.html` — Main HTML layout containing all surprise scenes and the photo lightbox.
- `styles.css` — Styling, theme palettes, and scene transition animations.
- `script.js` — Scene logic, canvas animations, scratch cards, carousel controls, and music handling.
- `config.js` — Central configuration file (`window.BIRTHDAY_CONFIG`) to customize names, themes, music, photos, quotes, coupons, and letter content.
- `audio1.mpeg` — Custom background music track.
- Image assets (`.jpg`, `.jpeg`, `.png`) — Photos displayed in the sky lanterns, photo wall, and memory lane carousel.

## Customization
Open `config.js` to easily edit:
- `recipientName`, `senderName`, and `turningAge`
- `theme` (`"black-pink-red"`, `"sapphire-rose"`, `"lavender-dream"`, `"emerald-gold"`, `"crimson-gold"`)
- `musicFile`, `musicVolume`, and `musicStyle`
- `lanternQuotes`, `collagePhotos`, `memories`, `scratchCoupons`, and `letterParagraphs`

## How to Run
1. Download or clone the project folder.
2. Open the folder in VS Code (or your preferred editor).
3. Open `index.html` directly in a web browser (or run it using the **Live Server** extension for the best audio/media experience).
4. Click **Unwrap it** and turn sound on for the full experience.
