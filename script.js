// ASCII Camera Configuration
const ASCII_CHARS = ' .\'`^",:;Il!i><~+_-?][}{1)(|\\/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$';

class ASCIICamera {
    constructor() {
        // DOM Elements
        this.video = document.getElementById('video');
        this.hiddenCanvas = document.getElementById('hiddenCanvas');
        this.asciiOutput = document.getElementById('asciiOutput');
        this.toggleButton = document.getElementById('toggleButton');
        this.statusText = document.getElementById('statusText');
        this.fpsCounter = document.getElementById('fpsCounter');
        this.charCount = document.getElementById('charCount');
        
        // Sliders
        this.resolutionSlider = document.getElementById('resolutionSlider');
        this.contrastSlider = document.getElementById('contrastSlider');
        this.brightnessSlider = document.getElementById('brightnessSlider');
        this.resolutionValue = document.getElementById('resolutionValue');
        this.contrastValue = document.getElementById('contrastValue');
        this.brightnessValue = document.getElementById('brightnessValue');
        
        // Canvas context
        this.ctx = this.hiddenCanvas.getContext('2d', { willReadFrequently: true });
        
        // State
        this.stream = null;
        this.isRunning = false;
        this.animationId = null;
        
        // Settings
        this.settings = {
            width: 100,
            height: 60,
            contrast: 1,
            brightness: 0
        };
        
        // FPS tracking
        this.frameCount = 0;
        this.lastFpsUpdate = performance.now();
        this.fps = 0;
        
        // Initialize
        this.init();
    }
    
    init() {
        // Event Listeners
        this.toggleButton.addEventListener('click', () => this.toggle());
        
        // Slider event listeners
        this.resolutionSlider.addEventListener('input', (e) => {
            this.settings.width = parseInt(e.target.value);
            this.settings.height = Math.floor(this.settings.width * 0.6); // Maintain aspect ratio
            this.resolutionValue.textContent = e.target.value;
        });
        
        this.contrastSlider.addEventListener('input', (e) => {
            this.settings.contrast = parseFloat(e.target.value);
            this.contrastValue.textContent = parseFloat(e.target.value).toFixed(1);
        });
        
        this.brightnessSlider.addEventListener('input', (e) => {
            this.settings.brightness = parseInt(e.target.value);
            this.brightnessValue.textContent = e.target.value;
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                e.preventDefault();
                this.toggle();
            } else if (e.code === 'KeyR') {
                this.resetSettings();
            }
        });
        
        // Set initial status
        this.updateStatus('OFFLINE');
    }
    
    async toggle() {
        if (this.isRunning) {
            this.stop();
        } else {
            await this.start();
        }
    }
    
    async start() {
        try {
            // Request camera access
            this.updateStatus('CONNECTING...');
            
            this.stream = await navigator.mediaDevices.getUserMedia({
                video: {
                    width: { ideal: 1280 },
                    height: { ideal: 720 },
                    facingMode: 'user'
                }
            });
            
            this.video.srcObject = this.stream;
            
            // Wait for video to be ready
            await new Promise((resolve) => {
                this.video.onloadedmetadata = () => {
                    this.video.play();
                    resolve();
                };
            });
            
            this.isRunning = true;
            this.toggleButton.classList.add('active');
            this.toggleButton.querySelector('.btn-text').textContent = 'STOP CAMERA';
            this.updateStatus('ONLINE');
            
            // Start the render loop
            this.render();
            
        } catch (error) {
            console.error('Camera access error:', error);
            this.updateStatus('ERROR');
            alert('Unable to access camera. Please ensure camera permissions are granted.');
        }
    }
    
    stop() {
        if (this.stream) {
            this.stream.getTracks().forEach(track => track.stop());
            this.stream = null;
        }
        
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
        
        this.isRunning = false;
        this.toggleButton.classList.remove('active');
        this.toggleButton.querySelector('.btn-text').textContent = 'START CAMERA';
        this.updateStatus('OFFLINE');
        this.fpsCounter.textContent = '0';
        this.charCount.textContent = '0';
        this.asciiOutput.textContent = '';
    }
    
    render() {
        if (!this.isRunning) return;
        
        // Set canvas size to match ASCII resolution
        this.hiddenCanvas.width = this.settings.width;
        this.hiddenCanvas.height = this.settings.height;
        
        // Draw video frame to canvas
        this.ctx.drawImage(
            this.video,
            0, 0,
            this.settings.width,
            this.settings.height
        );
        
        // Get pixel data
        const imageData = this.ctx.getImageData(
            0, 0,
            this.settings.width,
            this.settings.height
        );
        
        // Convert to ASCII
        const asciiArt = this.imageDataToASCII(imageData);
        
        // Display ASCII art
        this.asciiOutput.textContent = asciiArt;
        
        // Update character count
        this.charCount.textContent = asciiArt.length.toLocaleString();
        
        // Update FPS
        this.updateFPS();
        
        // Continue loop
        this.animationId = requestAnimationFrame(() => this.render());
    }
    
    imageDataToASCII(imageData) {
        const { data, width, height } = imageData;
        let ascii = '';
        
        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                const offset = (y * width + x) * 4;
                
                // Get RGB values
                const r = data[offset];
                const g = data[offset + 1];
                const b = data[offset + 2];
                
                // Convert to grayscale using luminance formula
                let gray = 0.299 * r + 0.587 * g + 0.114 * b;
                
                // Apply brightness adjustment
                gray += this.settings.brightness;
                
                // Apply contrast adjustment
                gray = ((gray - 128) * this.settings.contrast) + 128;
                
                // Clamp values
                gray = Math.max(0, Math.min(255, gray));
                
                // Map to ASCII character
                const charIndex = Math.floor((gray / 255) * (ASCII_CHARS.length - 1));
                ascii += ASCII_CHARS[charIndex];
            }
            ascii += '\n';
        }
        
        return ascii;
    }
    
    updateFPS() {
        this.frameCount++;
        const now = performance.now();
        const elapsed = now - this.lastFpsUpdate;
        
        // Update FPS every second
        if (elapsed >= 1000) {
            this.fps = Math.round((this.frameCount * 1000) / elapsed);
            this.fpsCounter.textContent = this.fps;
            this.frameCount = 0;
            this.lastFpsUpdate = now;
        }
    }
    
    updateStatus(status) {
        this.statusText.textContent = status;
        
        if (status === 'ONLINE') {
            this.statusText.classList.add('online');
        } else {
            this.statusText.classList.remove('online');
        }
    }
    
    resetSettings() {
        this.resolutionSlider.value = 100;
        this.contrastSlider.value = 1;
        this.brightnessSlider.value = 0;
        
        this.settings.width = 100;
        this.settings.height = 60;
        this.settings.contrast = 1;
        this.settings.brightness = 0;
        
        this.resolutionValue.textContent = '100';
        this.contrastValue.textContent = '1.0';
        this.brightnessValue.textContent = '0';
    }
}

// Initialize the application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const app = new ASCIICamera();
    
    // Add welcome message
    const welcomeMessage = `
    ╔═══════════════════════════════════════════════════════╗
    ║                                                       ║
    ║         W E L C O M E   T O   A S C I I   C A M       ║
    ║                                                       ║
    ║            Click 'START CAMERA' to begin              ║
    ║                                                       ║
    ║              Adjust settings in real-time             ║
    ║                                                       ║
    ╚═══════════════════════════════════════════════════════╝
    `;
    
    document.getElementById('asciiOutput').textContent = welcomeMessage;
});

// Add console welcome message
console.log('%c ASCII CAMERA v1.0 ', 'background: #000; color: #00ff41; font-size: 20px; font-family: monospace; padding: 10px; border: 2px solid #00ff41;');
console.log('%c System initialized successfully ', 'background: #000; color: #00ff41; font-size: 12px; font-family: monospace; padding: 5px;');
