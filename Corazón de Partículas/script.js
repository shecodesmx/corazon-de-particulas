const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
const particles = [];
const particleCount = 800;
const centerX = canvas.width / 2;
const centerY = canvas.height / 2;
class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.baseX = x;
        this.baseY = y;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.5 + 0.5;
    }
    
    update() {
        this.x += Math.sin(Date.now() * 0.001 + this.baseX) * 0.3;
        this.y += Math.cos(Date.now() * 0.001 + this.baseY) * 0.3;
        
        this.x += (this.baseX - this.x) * 0.05;
        this.y += (this.baseY - this.y) * 0.05;
        
        this.opacity = 0.5 + Math.sin(Date.now() * 0.002 + this.baseX) * 0.3;
    }
    
    draw() {
        ctx.fillStyle = `rgba(255, ${100 + Math.sin(Date.now() * 0.001) * 50}, ${150 + Math.sin(Date.now() * 0.001) * 50}, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function createHeartShape() {
    const scale = Math.min(canvas.width, canvas.height) / 4;
    
    for (let i = 0; i < particleCount; i++) {
        const angle = (i / particleCount) * Math.PI * 2;
        
        const x = 16 * Math.pow(Math.sin(angle), 3);
        const y = -(13 * Math.cos(angle) - 5 * Math.cos(2 * angle) - 2 * Math.cos(3 * angle) - Math.cos(4 * angle));
        
        const noiseX = (Math.random() - 0.5) * 4;
        const noiseY = (Math.random() - 0.5) * 4;
        
        particles.push(new Particle(
            centerX + (x * scale) / 16 + noiseX,
            centerY + (y * scale) / 16 + noiseY
        ));
    }
    
    for (let i = 0; i < 150; i++) {
        const star = new Particle(
            Math.random() * canvas.width,
            Math.random() * canvas.height
        );
        star.size = Math.random() * 1.5;
        particles.push(star);
    }
}

function animate() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });
    
    requestAnimationFrame(animate);
}

createHeartShape();
animate();

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    particles.length = 0;
    createHeartShape();
});