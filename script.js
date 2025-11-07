// ==========================================
// NERD/HACKER TERMINAL THEME - JAVASCRIPT
// ==========================================

// Matrix Rain Effect
const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');

// Set canvas size
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Matrix characters
const matrix = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+-=[]{}|;:,.<>?/~`";
const matrixChars = matrix.split('');

const fontSize = 14;
const columns = canvas.width / fontSize;

// Array for drops - one per column
const drops = [];
for (let i = 0; i < columns; i++) {
    drops[i] = 1;
}

// Draw matrix rain
function drawMatrix() {
    // Black background with transparency for fade effect
    ctx.fillStyle = 'rgba(12, 12, 12, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Green text
    ctx.fillStyle = '#00ff41';
    ctx.font = fontSize + 'px monospace';

    // Loop through drops
    for (let i = 0; i < drops.length; i++) {
        // Random character
        const text = matrixChars[Math.floor(Math.random() * matrixChars.length)];

        // Draw character
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        // Reset drop randomly or when it reaches bottom
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }

        // Increment Y coordinate
        drops[i]++;
    }
}

// Run matrix animation
setInterval(drawMatrix, 35);

// Resize canvas on window resize
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// ==========================================
// TYPING EFFECT
// ==========================================

const typedTextElement = document.querySelector('.typed-text');
const texts = [
    'whoami',
    'cat profile.txt',
    'ls -la experience/',
    './initialize.sh',
    'echo "Building the future..."'
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeText() {
    const currentText = texts[textIndex];

    if (isDeleting) {
        typedTextElement.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
    } else {
        typedTextElement.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentText.length) {
        // Pause at end
        typingSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        typingSpeed = 500;
    }

    setTimeout(typeText, typingSpeed);
}

// Start typing effect
if (typedTextElement) {
    setTimeout(typeText, 1000);
}

// ==========================================
// TERMINAL BOOT ANIMATION
// ==========================================

window.addEventListener('load', () => {
    const terminalWindows = document.querySelectorAll('.terminal-window');

    terminalWindows.forEach((terminal, index) => {
        setTimeout(() => {
            terminal.style.animation = 'terminalBoot 0.5s ease-out';
        }, index * 100);
    });
});

// ==========================================
// SMOOTH SCROLL
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==========================================
// NAVIGATION ACTIVE STATE
// ==========================================

const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

function updateActiveNav() {
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.style.color = '';
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.style.color = '#00ffff';
                    link.style.textShadow = '0 0 10px rgba(0, 255, 255, 0.8)';
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveNav);

// ==========================================
// TERMINAL CONTROLS (Easter Egg)
// ==========================================

const closeButtons = document.querySelectorAll('.control.close');
const minimizeButtons = document.querySelectorAll('.control.minimize');
const maximizeButtons = document.querySelectorAll('.control.maximize');

closeButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const terminal = button.closest('.terminal-window, .terminal-nav');

        // Glitch effect before hiding
        terminal.style.animation = 'glitch 0.3s';

        setTimeout(() => {
            terminal.style.display = 'none';

            // Show restore notification
            const notification = document.createElement('div');
            notification.textContent = `$ Terminal closed. Refresh to restore.`;
            notification.style.cssText = `
                position: fixed;
                bottom: 20px;
                right: 20px;
                background: rgba(0, 255, 65, 0.9);
                color: #000;
                padding: 1rem;
                border-radius: 4px;
                font-family: monospace;
                z-index: 9999;
                animation: slideIn 0.3s ease-out;
            `;
            document.body.appendChild(notification);

            setTimeout(() => {
                notification.remove();
            }, 3000);
        }, 300);
    });
});

minimizeButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const terminal = button.closest('.terminal-window, .terminal-nav');
        const content = terminal.querySelector('.terminal-content, .nav-content');

        if (content.style.display === 'none') {
            content.style.display = 'block';
            content.style.animation = 'terminalBoot 0.3s ease-out';
        } else {
            content.style.display = 'none';
        }
    });
});

maximizeButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const terminal = button.closest('.terminal-window, .terminal-nav');

        if (terminal.style.position === 'fixed') {
            terminal.style.position = '';
            terminal.style.top = '';
            terminal.style.left = '';
            terminal.style.width = '';
            terminal.style.height = '';
            terminal.style.zIndex = '';
            terminal.style.margin = '0 0 2rem 0';
        } else {
            terminal.style.position = 'fixed';
            terminal.style.top = '1rem';
            terminal.style.left = '1rem';
            terminal.style.width = 'calc(100% - 2rem)';
            terminal.style.height = 'calc(100% - 2rem)';
            terminal.style.zIndex = '1000';
            terminal.style.margin = '0';
            terminal.style.overflow = 'auto';
        }
    });
});

// ==========================================
// GLITCH TEXT EFFECT ON HOVER
// ==========================================

const glitchElements = document.querySelectorAll('.terminal-title, .ascii-art');

glitchElements.forEach(element => {
    element.addEventListener('mouseenter', () => {
        element.style.animation = 'glitch 0.3s infinite';
    });

    element.addEventListener('mouseleave', () => {
        element.style.animation = '';
    });
});

// ==========================================
// KONAMI CODE EASTER EGG
// ==========================================

let konamiCode = [];
const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑↑↓↓←→←→BA

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.keyCode);
    konamiCode = konamiCode.slice(-10);

    if (konamiCode.join('') === konamiSequence.join('')) {
        activateHackerMode();
    }
});

function activateHackerMode() {
    const body = document.body;

    // Create notification
    const notification = document.createElement('div');
    notification.innerHTML = `
        <div style="
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0, 255, 65, 0.95);
            color: #000;
            padding: 2rem;
            border-radius: 8px;
            font-family: monospace;
            font-size: 1.2rem;
            z-index: 99999;
            text-align: center;
            box-shadow: 0 0 50px rgba(0, 255, 65, 0.8);
        ">
            <h2 style="margin-bottom: 1rem;">🎮 HACKER MODE ACTIVATED 🎮</h2>
            <p>Welcome, Neo...</p>
            <p style="margin-top: 0.5rem; font-size: 0.9rem;">Matrix intensity increased!</p>
        </div>
    `;

    document.body.appendChild(notification);

    // Increase matrix speed
    canvas.style.opacity = '0.4';

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// ==========================================
// CONSOLE MESSAGES
// ==========================================

console.log('%c SYSTEM BOOT SEQUENCE INITIATED ', 'background: #00ff41; color: #000; font-size: 16px; padding: 10px; font-family: monospace;');
console.log('%c [✓] Loading kernel modules... ', 'color: #00ff41; font-family: monospace;');
console.log('%c [✓] Initializing network protocols... ', 'color: #00ff41; font-family: monospace;');
console.log('%c [✓] Matrix renderer online... ', 'color: #00ff41; font-family: monospace;');
console.log('%c [✓] Terminal emulator ready... ', 'color: #00ff41; font-family: monospace;');
console.log('%c [✓] All systems operational! ', 'color: #00ff41; font-family: monospace;');
console.log('%c ', '');
console.log('%c 🎮 Easter Egg: Try the Konami Code! (↑↑↓↓←→←→BA) ', 'background: #ffb000; color: #000; padding: 5px; font-family: monospace;');
console.log('%c ', '');
console.log('%c Built with <3 by Buğra Ayan ', 'color: #00ffff; font-family: monospace;');

// ==========================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ==========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all terminal windows
document.querySelectorAll('.terminal-window').forEach(terminal => {
    terminal.style.opacity = '0';
    terminal.style.transform = 'translateY(30px)';
    terminal.style.transition = 'opacity 0.6s, transform 0.6s';
    observer.observe(terminal);
});

// ==========================================
// RANDOM GLITCH EFFECT
// ==========================================

setInterval(() => {
    const randomElement = document.querySelectorAll('.terminal-title')[Math.floor(Math.random() * document.querySelectorAll('.terminal-title').length)];

    if (randomElement && Math.random() > 0.97) {
        randomElement.style.animation = 'glitch 0.2s';

        setTimeout(() => {
            randomElement.style.animation = '';
        }, 200);
    }
}, 3000);

// ==========================================
// PERFORMANCE OPTIMIZATION
// ==========================================

// Pause matrix when tab is not visible
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        canvas.style.opacity = '0';
    } else {
        canvas.style.opacity = '0.15';
    }
});

// Reduce matrix on mobile for performance
if (window.innerWidth < 768) {
    canvas.style.opacity = '0.08';
}

// ==========================================
// CUSTOM CURSOR (Optional)
// ==========================================

if (window.innerWidth > 1024) {
    const cursor = document.createElement('div');
    cursor.style.cssText = `
        position: fixed;
        width: 8px;
        height: 8px;
        background: #00ff41;
        border-radius: 50%;
        pointer-events: none;
        z-index: 99999;
        box-shadow: 0 0 10px rgba(0, 255, 65, 0.8);
        opacity: 0;
        transition: opacity 0.2s;
    `;
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX - 4 + 'px';
        cursor.style.top = e.clientY - 4 + 'px';
        cursor.style.opacity = '0.6';
    });

    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
    });
}

// ==========================================
// TERMINAL SOUND EFFECTS (Optional)
// ==========================================

function playTerminalSound() {
    // Create a simple beep sound using Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'square';

    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
}

// Add sound to buttons (optional, commented out by default)
// document.querySelectorAll('.terminal-button').forEach(button => {
//     button.addEventListener('click', playTerminalSound);
// });
