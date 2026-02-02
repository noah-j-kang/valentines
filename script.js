// DOM Elements
const noBtn = document.querySelector('.btn-no');
const yesBtn = document.querySelector('.btn-yes');
const confettiCanvas = document.getElementById('confetti');

// Utility: Random Number
const random = (min, max) => Math.random() * (max - min) + min;

// Feature 1: "No" Button Evasion
if (noBtn) {
    const startEvasion = () => {
        // Get container dimensions
        const container = document.querySelector('.container');

        // Lock dimensions to prevent resizing
        if (!noBtn.style.width) {
            noBtn.style.width = `${noBtn.offsetWidth}px`;
            noBtn.style.height = `${noBtn.offsetHeight}px`;
        }

        // Handle initial position for smooth transition
        // The button starts with CSS right/bottom. We need to convert this to explicit top/left
        // so the transition has a start value to animate from.
        if (!noBtn.style.left || noBtn.style.left === 'auto') {
            // Get current computed positions relative to offsetParent (the container)
            const currentLeft = noBtn.offsetLeft;
            const currentTop = noBtn.offsetTop;

            // Set these explicitly
            noBtn.style.left = `${currentLeft}px`;
            noBtn.style.top = `${currentTop}px`;

            // Clear CSS positioning that might conflict
            noBtn.style.right = 'auto';
            noBtn.style.bottom = 'auto';
            noBtn.style.transform = 'none'; // distinct from CSS transform

            // Force a reflow so the browser accepts this as the "start" frame
            void noBtn.offsetWidth;
        }

        // Calculate new position
        // Use client dims (padding box) - button dims
        const maxX = container.clientWidth - noBtn.offsetWidth;
        const maxY = container.clientHeight - noBtn.offsetHeight;

        const randomX = Math.floor(Math.random() * maxX);
        const randomY = Math.floor(Math.random() * maxY);

        // Apply new position (transition will handle the glide)
        noBtn.style.left = `${randomX}px`;
        noBtn.style.top = `${randomY}px`;
    };

    noBtn.addEventListener('mouseover', startEvasion);
    noBtn.addEventListener('touchstart', (e) => {
        e.preventDefault(); // Prevent click on touch devices
        startEvasion();
    });
    noBtn.addEventListener('click', (e) => {
        e.preventDefault();
        startEvasion();
    });
}

// Feature 2: "Yes" Button Redirection
if (yesBtn) {
    yesBtn.addEventListener('click', () => {
        window.location.href = 'celebrate.html';
    });
}

// Feature 3: Confetti Animation (Only on celebration page)
if (confettiCanvas) {
    const ctx = confettiCanvas.getContext('2d');
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;

    const pieces = [];
    const colors = ['#FF6961', '#FFB7B2', '#FF9A9E', '#FECFEF', '#FFF'];

    class ConfettiPiece {
        constructor() {
            this.x = Math.random() * confettiCanvas.width;
            this.y = Math.random() * confettiCanvas.height - confettiCanvas.height;
            this.size = random(5, 12);
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.velocity = {
                x: random(-2, 2),
                y: random(2, 5)
            };
            this.rotation = random(0, 360);
            this.rotationSpeed = random(-5, 5);
        }

        update() {
            this.y += this.velocity.y;
            this.x += this.velocity.x;
            this.rotation += this.rotationSpeed;

            if (this.y > confettiCanvas.height) {
                this.y = -20;
                this.x = Math.random() * confettiCanvas.width;
            }
        }

        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate((this.rotation * Math.PI) / 180);
            ctx.fillStyle = this.color;
            ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
            ctx.restore();
        }
    }

    // Initialize confetti
    for (let i = 0; i < 150; i++) {
        pieces.push(new ConfettiPiece());
    }

    function animateConfetti() {
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        pieces.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animateConfetti);
    }

    animateConfetti();

    // Resize handler
    window.addEventListener('resize', () => {
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;
    });
}

// Bonus: Floating Hearts Background
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    heart.innerHTML = '❤';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 7 + 's';
    heart.style.opacity = Math.random();
    heart.style.fontSize = Math.random() * 20 + 10 + 'px';

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000); // Remove after animation
}

setInterval(createHeart, 500);
