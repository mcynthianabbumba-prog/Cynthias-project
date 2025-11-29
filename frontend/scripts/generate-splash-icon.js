/**
 * Generate splash icon using canvas (Node.js version)
 * Run: node scripts/generate-splash-icon.js
 */

const fs = require('fs');
const path = require('path');

// Create a simple base64 encoded PNG (200x200 WhatsApp green with white chat bubble)
// This is a minimal valid PNG - you should replace it with the HTML generator output
const createPlaceholderSplash = () => {
  const outputPath = path.join(__dirname, '../assets/images/splash-icon.png');
  
  console.log(`
╔══════════════════════════════════════════════════════════════╗
║        WhatsApp Splash Icon Generator                        ║
╚══════════════════════════════════════════════════════════════╝

To create the splash-icon.png:

OPTION 1 (Easiest):
1. Open: frontend/assets/images/generate-splash.html in your browser
2. Click "Download Splash Image" button
3. Save it as splash-icon.png in: frontend/assets/images/

OPTION 2 (Manual):
Create a 200x200px PNG image with:
- WhatsApp green (#25D366) chat bubble icon
- Transparent or white background
- Centered design

The splash screen background color (#128C7E) is already configured in app.json.

After creating the file, restart your Expo dev server.
`);

  // Check if file exists
  if (fs.existsSync(outputPath)) {
    console.log('✓ splash-icon.png already exists!');
  } else {
    console.log('✗ splash-icon.png not found. Please create it using one of the options above.');
  }
};

if (require.main === module) {
  createPlaceholderSplash();
}

module.exports = { createPlaceholderSplash };

