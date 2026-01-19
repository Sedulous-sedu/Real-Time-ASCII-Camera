# 📹 Real-Time ASCII Camera

![Matrix Vision](https://img.shields.io/badge/ASCII-Vision-00ff41?style=for-the-badge)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-yellow?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-Canvas-orange?style=for-the-badge)

> Transform your webcam feed into stunning real-time ASCII art with a Matrix-inspired terminal aesthetic

## ✨ Features

### 🎥 Core Functionality
- **Real-Time Processing**: Converts webcam video to ASCII characters at 30+ FPS
- **Grayscale Conversion**: Uses luminance formula (0.299R + 0.587G + 0.114B) for accurate brightness
- **ASCII Mapping**: Maps brightness values to 65 different ASCII characters for detailed output
- **Efficient Rendering**: Uses `requestAnimationFrame` for smooth, browser-optimized performance

### 🎮 Interactive Controls
- **Resolution Slider**: Adjust ASCII output resolution (40-200 characters wide)
- **Contrast Control**: Fine-tune image contrast (0.5x - 2.0x)
- **Brightness Adjustment**: Modify brightness levels (-50 to +50)
- **Real-Time Updates**: All settings apply instantly without lag

### 🎨 Matrix Aesthetic
- **Green-on-Black Theme**: Classic Matrix terminal look
- **Glowing Text Effects**: Neon-green text with subtle glow
- **Smooth Animations**: Fade-ins, pulses, and scanline effects
- **Responsive Design**: Works on desktop, tablet, and mobile devices

### 📊 Live Statistics
- **FPS Counter**: Monitor rendering performance in real-time
- **Character Count**: See total ASCII characters being rendered
- **Status Indicator**: Visual feedback for camera connection state

### ⌨️ Keyboard Shortcuts
- **SPACE**: Toggle camera on/off
- **R**: Reset all settings to defaults

## 🚀 Quick Start

### Running the Application

1. **Open in Browser**:
   ```bash
   # Navigate to the project directory
   cd "/Users/abinrajbhaskarandevarajan/.gemini/antigravity/scratch/Real-Time ASCII Camera"
   
   # Option 1: Open directly in default browser (macOS)
   open index.html
   
   # Option 2: Use a local server (recommended for best performance)
   python3 -m http.server 8000
   # Then visit: http://localhost:8000
   ```

2. **Grant Camera Permissions**:
   - When prompted, click "Allow" to grant camera access
   - Make sure your webcam is connected and not in use by other applications

3. **Start Capturing**:
   - Click the **"START CAMERA"** button
   - Adjust settings using the sliders
   - Enjoy your ASCII video feed!

## 🛠️ Technical Details

### Architecture

```
ASCII Camera
├── index.html      - DOM structure and semantic HTML
├── styles.css      - Matrix theme and responsive design
└── script.js       - Core processing logic
```

### How It Works

1. **Camera Access**:
   ```javascript
   navigator.mediaDevices.getUserMedia({ video: true })
   ```
   Requests webcam access with optimal resolution (1280x720)

2. **Frame Processing**:
   - Video frames are drawn to a hidden canvas at reduced resolution
   - Pixel data is extracted using `getImageData()`
   - Each pixel is converted to grayscale using luminance formula

3. **ASCII Mapping**:
   ```javascript
   const ASCII_CHARS = ' .\'`^",:;Il!i><~+_-?][}{1)(|\\/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$';
   ```
   Characters range from space (darkest) to @ (brightest)

4. **Real-Time Rendering**:
   - Uses `requestAnimationFrame` for smooth 60fps rendering
   - Displays ASCII art in a `<pre>` tag with monospace font
   - Updates FPS counter and statistics

### Performance Optimization

- **Canvas Reuse**: Single hidden canvas for all processing
- **Efficient Loops**: Optimized pixel iteration
- **RequestAnimationFrame**: Browser-native rendering loop
- **Minimal DOM Updates**: Only updates text content, no reflows
- **willReadFrequently**: Canvas context optimization flag

### Browser Compatibility

- ✅ Chrome 53+
- ✅ Firefox 36+
- ✅ Safari 11+
- ✅ Edge 79+

**Requirements**: Modern browser with WebRTC support

## 🎨 Customization

### Changing ASCII Character Set

Edit `script.js` line 2:
```javascript
// More detailed (65 chars - default)
const ASCII_CHARS = ' .\'`^",:;Il!i><~+_-?][}{1)(|\\/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$';

// Simpler (10 chars)
const ASCII_CHARS = ' .:-=+*#%@';

// Block characters
const ASCII_CHARS = ' ░▒▓█';
```

### Adjusting Color Scheme

Edit CSS variables in `styles.css`:
```css
:root {
    --matrix-green: #00ff41;      /* Primary color */
    --matrix-green-dim: #00aa2b;  /* Secondary color */
    --matrix-bg: #000000;         /* Background */
}
```

### Changing Default Resolution

Edit `index.html` line 40:
```html
<input type="range" id="resolutionSlider" min="40" max="200" value="100">
```

## 📝 Code Structure

### Main Class: `ASCIICamera`

```javascript
class ASCIICamera {
    constructor()           // Initialize DOM elements and state
    init()                  // Set up event listeners
    async start()           // Request camera and begin rendering
    stop()                  // Stop camera and cleanup
    render()                // Main rendering loop
    imageDataToASCII()      // Convert pixel data to ASCII
    updateFPS()             // Calculate and display FPS
    updateStatus()          // Update status indicator
    resetSettings()         // Reset all controls to defaults
}
```

## 🐛 Troubleshooting

### Camera Not Working
- **Check Permissions**: Ensure camera access is granted in browser settings
- **Close Other Apps**: Make sure no other application is using the camera
- **Use HTTPS**: Some browsers require HTTPS for `getUserMedia` (or use localhost)

### Performance Issues
- **Lower Resolution**: Reduce the resolution slider value
- **Close Other Tabs**: Free up browser resources
- **Update Browser**: Ensure you're using the latest browser version

### Display Issues
- **Font Not Loading**: Check internet connection for Google Fonts
- **Layout Broken**: Try resizing the browser window
- **ASCII Too Small**: Adjust browser zoom (Cmd/Ctrl + Plus)

## 🎯 Future Enhancements

Potential features to add:
- [ ] Screenshot/export functionality
- [ ] Color ASCII mode (preserve RGB values)
- [ ] Edge detection mode
- [ ] Recording to video file
- [ ] Different character set presets
- [ ] Invert colors option
- [ ] Mirror/flip controls

## 📄 License

This project is open source and available for educational and personal use.

## 🙏 Credits

- **Font**: Roboto Mono & Share Tech Mono (Google Fonts)
- **Inspiration**: The Matrix (1999)
- **Technology**: HTML5 Canvas API, WebRTC getUserMedia

---

<div align="center">

**Made with 💚 and Matrix vibes**

Press `SPACE` to enter the Matrix

</div>
