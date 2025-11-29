# Splash Screen Image Guide

## Current Configuration
The splash screen is configured in `app.json` with:
- **Background Color**: `#128C7E` (WhatsApp dark green)
- **Image**: `./assets/images/splash-icon.png`
- **Image Width**: 200px
- **Resize Mode**: contain

## Creating the Splash Image

### Option 1: Use the SVG (Recommended)
1. Open `splash-icon.svg` in a design tool (Figma, Adobe Illustrator, etc.)
2. Export as PNG at 200x200 pixels (or higher resolution for @2x and @3x)
3. Save as `splash-icon.png` in `frontend/assets/images/`

### Option 2: Create a Simple WhatsApp Logo
The splash image should feature:
- **WhatsApp green** (`#25D366`) for the icon
- **White background** or transparent
- **Simple chat bubble icon** or WhatsApp logo
- **Centered design**

### Recommended Dimensions:
- **Base**: 200x200px (1x)
- **Retina**: 400x400px (2x) - optional
- **High DPI**: 600x600px (3x) - optional

### Design Elements:
- Chat bubble icon in WhatsApp green (#25D366)
- White or transparent background
- Simple, clean design that matches WhatsApp branding

## Quick Create with Online Tools:
1. Use Canva, Figma, or similar tools
2. Create a 200x200px canvas
3. Add a WhatsApp-style chat bubble icon
4. Use color #25D366 for the icon
5. Export as PNG
6. Save to `frontend/assets/images/splash-icon.png`

## Testing:
After updating the splash image, run:
```bash
npx expo prebuild --clean
```
Then restart your development server to see the new splash screen.

