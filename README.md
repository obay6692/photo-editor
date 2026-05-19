# Photo Editor

A browser-based image editor with a rich set of editing tools — crop, rotate, resize, filters, drawing, text, shapes, and stickers. Built on top of the Pixie editor (AngularJS + Fabric.js) and bundled as a static web app.

## Features

- **Basics** — Crop, Rotate, Resize, Rounded corners, Canvas background color, Merge layers
- **Text** — 50+ Google Fonts, color, outline, background, alignment, decorations
- **Drawing** — Multiple brushes (pencil, spray, circle, square, diamond, lines) with adjustable thickness, color, and shadow
- **Filters** — Grayscale, Sepia, Invert, Brightness, Noise, Pixelate, Sharpen, Blur, Emboss, Tint, Multiply, Blend, and more
- **Shapes** — Built-in shapes with fill (color, gradient, image), stroke, and shadow controls
- **Stickers** — 8 categories: bubbles, stars, transportation, doodles, landmarks, beach, animals, clouds
- **Layers panel** — Reorder, lock, hide, and delete objects
- **History panel** — Undo/redo through editing steps
- **Save** — Export as JPEG (with quality control), PNG, or JSON (editor state)
- **Open** — Load an image from your computer or from a URL

## Quick Start

The app is a static site — no build step required. You only need a local HTTP server (opening `index.html` directly with `file://` will not work due to browser CORS restrictions).

### Option 1 — Python (simplest)

```bash
python -m http.server 8000
```

Then open: <http://localhost:8000>

### Option 2 — Node.js

```bash
npx serve .
```

### Option 3 — PHP (enables the URL-image proxy)

```bash
php -S localhost:8000
```

Using PHP also enables `launderer.php`, which lets the editor fetch images from external URLs (works around CORS).

## Project Structure

```
.
├── index.html              # App entry (AngularJS templates + markup)
├── config.json             # Sticker categories config
├── pixie-integrate.js      # Pixie editor integration helpers
├── launderer.php           # Optional CORS proxy for remote images
├── gulpfile.js             # Build pipeline (LESS, JS concat/uglify)
├── package.json            # Dev dependencies (gulp toolchain)
└── assets/
    ├── css/                # Compiled stylesheets
    ├── fonts/              # Material Design icon font
    ├── images/             # UI images, filters, brushes, stickers, gradients, textures
    ├── js/                 # Compiled application bundle (scripts.min.js)
    └── less/               # LESS source files
```

## Development

To rebuild styles/scripts from `assets/less/` and source JS:

```bash
npm install
npx gulp
```

## Browser Support

Modern desktop browsers (Chrome, Firefox, Edge, Safari). Mobile browsers are supported but desktop is recommended for the full UI.

## License

For personal use. The bundled Pixie editor is a third-party component — refer to its original license for redistribution terms.
