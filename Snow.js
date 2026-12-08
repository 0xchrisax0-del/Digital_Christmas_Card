// Initialize the Canvas.
const canvas = document.getElementById('snowCanvas');
const ctx = canvas.getContext('2d');

// Set the canvas size to fill the window.
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Settings...
const flakeCount = 200;

function random(min, max){
    return Math.random() * (max - min) + min;
}

// Create the snowflakes and randomize the amount.
function createSnowflake() {
    const radius = random(1, 4);

    return {
        x: random(0, canvas.width),
        y: random(0, canvas.height),
        radius: radius,
        speed: radius * 20,
        drift: random(-10, 10),
        opacity: random(0.5, 1)
    };
}

const flakes = [];
for (let i = 0; i < flakeCount; i++) {
    flakes.push(createSnowflake());
}

// Update the snowflake positions.
function update(dt){
    for (const flake of flakes) {
        flake.y += flake.speed * dt;
        flake.x += flake.drift * dt;

    // Recycle snowflakes that have fallen off the screen.
    if(flake.y > canvas.height + flake.radius) {
        flake.y = -flake.radius;
        flake.x = random(0, canvas.width);
    }

    // Wrap snowflakes around the screen horizontally.
    if(flake.x > canvas.width) flake.x = 0;
    if(flake.x < 0) flake.x = canvas.width;

    }
}

// Draw the snowflakes.
function draw(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const flake of flakes) {
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
        ctx.fill();
    }
}

// Animation loop.
let lastTime = performance.now();

function animate(now) {
    // Cap the dt to avoid large jumps in case of tab switching or performance issues.
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    update(dt);
    draw();
    requestAnimationFrame(animate);
}

requestAnimationFrame(animate);