// Smooth scrolling for navigation links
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

// Add parallax effect to floating sprites
window.addEventListener('scroll', () => {
    const sprites = document.querySelectorAll('.sprite');
    const scrolled = window.pageYOffset;
    
    sprites.forEach((sprite, index) => {
        const speed = 0.5 + (index * 0.1);
        sprite.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Random color shift effect for logo
const logo = document.querySelector('.logo-text');
const colors = ['#ff10f0', '#00f0ff', '#39ff14', '#ffff00'];
let colorIndex = 0;

setInterval(() => {
    colorIndex = (colorIndex + 1) % colors.length;
    if (logo) {
        logo.style.color = colors[colorIndex];
    }
}, 3000);

// Add glitch effect to hero title randomly
const glitchTitle = document.querySelector('.glitch');
if (glitchTitle) {
    setInterval(() => {
        if (Math.random() > 0.8) {
            glitchTitle.style.transform = `translate(${Math.random() * 4 - 2}px, ${Math.random() * 4 - 2}px)`;
            setTimeout(() => {
                glitchTitle.style.transform = 'translate(0, 0)';
            }, 100);
        }
    }, 200);
}

// Add pixel trail effect on mouse move
let lastX = 0;
let lastY = 0;

document.addEventListener('mousemove', (e) => {
    // Only create trail occasionally to avoid performance issues
    if (Math.random() > 0.95) {
        const trail = document.createElement('div');
        trail.className = 'pixel-trail';
        trail.style.cssText = `
            position: fixed;
            width: 8px;
            height: 8px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            pointer-events: none;
            z-index: 9997;
            box-shadow: 0 0 10px currentColor;
            animation: fade-out 1s forwards;
        `;
        document.body.appendChild(trail);
        
        setTimeout(() => {
            trail.remove();
        }, 1000);
    }
});

// Add fade-out animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fade-out {
        to {
            opacity: 0;
            transform: scale(0);
        }
    }
`;
document.head.appendChild(style);

// Konami Code Easter Egg
let konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            activateEasterEgg();
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

function activateEasterEgg() {
    document.body.style.animation = 'rainbow 2s linear infinite';
    const easterEggStyle = document.createElement('style');
    easterEggStyle.textContent = `
        @keyframes rainbow {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
        }
    `;
    document.head.appendChild(easterEggStyle);
    
    alert('🎮 KONAMI CODE ACTIVATED! 🎮\nYou found the secret! +1 Player Level!');
    
    setTimeout(() => {
        document.body.style.animation = '';
    }, 5000);
}

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 1s';
        document.body.style.opacity = '1';
    }, 100);
});

// Card hover sound effect simulation (visual feedback)
const cards = document.querySelectorAll('.about-card, .review-card');
cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.animation = 'pulse 0.3s';
    });
    card.addEventListener('animationend', () => {
        card.style.animation = '';
    });
});

const pulseAnimation = document.createElement('style');
pulseAnimation.textContent = `
    @keyframes pulse {
        0%, 100% { transform: scale(1) translateY(-10px); }
        50% { transform: scale(1.02) translateY(-10px); }
    }
`;
document.head.appendChild(pulseAnimation);
