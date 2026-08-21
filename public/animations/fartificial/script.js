// ===== CONFIGURACIÓN =====
const CONFIG = {
    COLORS: ['#ff0040', '#ff6b00', '#ffb800', '#00ff88', '#00d4ff', '#aa00ff', '#ff00ff', '#ff3333', '#33ff33', '#33ccff'],
    GRAVITY: 0.12,
    FRICTION: 0.985,
    EXPLOSION_PARTICLES: 80,
    SPARK_COUNT: 10,
    MAX_PARTICLES: 1200, // Límite duro
    SOFT_LIMIT: 1000,    // Límite suave
    MAX_ROCKETS: 5
};

// ===== ESTADO GLOBAL =====
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
let fireworks = [];
let rockets = [];
let flashes = [];
let stars = [];

// ===== UTILIDADES =====
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function getTotalParticles() {
    let total = 0;
    for (const f of fireworks) total += f.particles.length;
    return total;
}

// ===== ESTRELLAS DE FONDO =====
for (let i = 0; i < 200; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 1.5 + 0.5,
        twinkle: Math.random() * Math.PI * 2
    });
}

function drawStars() {
    stars.forEach(star => {
        star.twinkle += 0.02;
        const alpha = 0.5 + Math.sin(star.twinkle) * 0.5;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${alpha * 0.5})`;
        ctx.fill();
    });
}

// ===== PARTÍCULA =====
class Particle {
    constructor(x, y, vx, vy, color, size, life) {
        this.x = x; this.y = y; this.vx = vx; this.vy = vy;
        this.color = color; this.size = size; this.life = life;
        this.alpha = 1; this.decay = 0.008 + Math.random() * 0.012;
        this.trail = []; this.maxTrail = 3;
        this.cachedColor = null;
    }

    update() {
        this.trail.push({x: this.x, y: this.y});
        if (this.trail.length > this.maxTrail) this.trail.shift();
        
        this.vx *= CONFIG.FRICTION;
        this.vy *= CONFIG.FRICTION;
        this.vy += CONFIG.GRAVITY;
        this.x += this.vx;
        this.y += this.vy;
        this.life -= this.decay;
        this.alpha = Math.max(0, this.life);
        this.currentSize = this.size * (0.3 + this.life * 0.7);
    }

    draw(ctx) {
        if (this.alpha <= 0 || this.currentSize < 0.1) return;
        
        if (!this.cachedColor) {
            this.cachedColor = this.color.replace(')', `,${this.alpha})`).replace('rgb', 'rgba');
        }

        const total = getTotalParticles();
        const isHeavy = total > 800;

        if (isHeavy) {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.currentSize, 0, Math.PI * 2);
            ctx.fillStyle = this.cachedColor;
            ctx.fill();
            return;
        }

        // Trail
        if (this.trail.length > 1) {
            for (let i = 1; i < this.trail.length; i++) {
                const alpha = (i / this.trail.length) * this.alpha * 0.3;
                ctx.beginPath();
                ctx.moveTo(this.trail[i-1].x, this.trail[i-1].y);
                ctx.lineTo(this.trail[i].x, this.trail[i].y);
                ctx.strokeStyle = this.color.replace(')', `,${alpha})`).replace('rgb', 'rgba');
                ctx.lineWidth = this.currentSize * (i / this.trail.length) * 0.5;
                ctx.stroke();
            }
        }

        // Glow
        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.currentSize * 4);
        gradient.addColorStop(0, this.color.replace(')', `,${this.alpha * 0.8})`).replace('rgb', 'rgba'));
        gradient.addColorStop(0.5, this.color.replace(')', `,${this.alpha * 0.3})`).replace('rgb', 'rgba'));
        gradient.addColorStop(1, this.color.replace(')', `,0)`).replace('rgb', 'rgba'));
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.currentSize * 4, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Núcleo
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.currentSize, 0, Math.PI * 2);
        ctx.fillStyle = this.cachedColor;
        ctx.fill();

        if (this.life > 0.5) {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.currentSize * 0.3, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255,255,255,${this.alpha * 0.8})`;
            ctx.fill();
        }
    }

    isDead() { return this.life <= 0 || this.alpha <= 0; }
}

// ===== FUEGO ARTIFICIAL =====
class Firework {
    constructor(x, y) {
        this.x = x; this.y = y;
        this.particles = [];
        this.color = CONFIG.COLORS[Math.floor(Math.random() * CONFIG.COLORS.length)];
        this.age = Date.now();

        // Límite de partículas
        const available = CONFIG.MAX_PARTICLES - getTotalParticles();
        if (available < 10) return;

        let count = Math.min(CONFIG.EXPLOSION_PARTICLES + Math.floor(Math.random() * 80), available);
        const type = Math.floor(Math.random() * 4);

        for (let i = 0; i < count; i++) {
            let vx, vy;
            const speed = 3 + Math.random() * 8;
            const angle = Math.random() * Math.PI * 2;

            switch(type) {
                case 0:
                    vx = Math.cos(angle) * speed;
                    vy = Math.sin(angle) * speed;
                    break;
                case 1:
                    const spikes = 5;
                    const spikeAngle = Math.floor(angle / (Math.PI * 2 / spikes)) * (Math.PI * 2 / spikes);
                    const dist = Math.random() > 0.3 ? 1 : 0.3;
                    vx = Math.cos(spikeAngle + (Math.random() - 0.5) * 0.3) * speed * dist;
                    vy = Math.sin(spikeAngle + (Math.random() - 0.5) * 0.3) * speed * dist;
                    break;
                case 2:
                    vx = Math.cos(angle) * speed * 0.7;
                    vy = Math.sin(angle) * speed * 0.7 + (Math.random() - 0.5) * 2;
                    break;
                case 3:
                    if (Math.random() < 0.5) {
                        vx = (Math.random() - 0.5) * speed * 2;
                        vy = (Math.random() - 0.5) * speed * 2;
                    } else {
                        const a = Math.random() * Math.PI * 2;
                        vx = Math.cos(a) * speed;
                        vy = Math.sin(a) * speed;
                    }
                    break;
            }

            const colorOffset = Math.floor(Math.random() * 30 - 15);
            const color = this.shiftColor(this.color, colorOffset);
            this.particles.push(new Particle(x, y, vx, vy, color, 1.5 + Math.random() * 3, 0.8 + Math.random() * 0.6));
        }

        // Chispas
        for (let i = 0; i < Math.min(CONFIG.SPARK_COUNT, available - this.particles.length); i++) {
            const a = Math.random() * Math.PI * 2;
            const s = 1 + Math.random() * 3;
            this.particles.push(new Particle(x, y, Math.cos(a) * s, Math.sin(a) * s - 1, '#ffffff', 0.5 + Math.random() * 1, 0.3 + Math.random() * 0.3));
        }
    }

    shiftColor(hex, amount) {
        let r = parseInt(hex.slice(1,3), 16);
        let g = parseInt(hex.slice(3,5), 16);
        let b = parseInt(hex.slice(5,7), 16);
        r = Math.max(0, Math.min(255, r + amount));
        g = Math.max(0, Math.min(255, g + amount));
        b = Math.max(0, Math.min(255, b + amount));
        return `rgb(${r},${g},${b})`;
    }

    update() {
        this.particles.forEach(p => p.update());
        this.particles = this.particles.filter(p => !p.isDead());
    }

    draw(ctx) {
        this.particles.forEach(p => p.draw(ctx));
    }

    isDead() { return this.particles.length === 0; }
}

// ===== COHETE =====
class Rocket {
    constructor(startX, targetX, targetY) {
        this.x = startX;
        this.y = canvas.height;
        this.targetX = targetX;
        this.targetY = targetY;
        this.alive = true;
        this.exploded = false;
        this.trail = [];
        
        const dx = targetX - startX;
        const dy = targetY - canvas.height;
        const dist = Math.sqrt(dx*dx + dy*dy);
        const speed = 7 + Math.random() * 3;
        this.vx = (dx / dist) * speed + (Math.random() - 0.5) * 0.5;
        this.vy = (dy / dist) * speed + (Math.random() - 0.5) * 0.5;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vx *= 0.99;
        this.vy *= 0.99;
        
        this.trail.push({x: this.x, y: this.y});
        if (this.trail.length > 15) this.trail.shift();

        const dx = this.x - this.targetX;
        const dy = this.y - this.targetY;
        if (Math.sqrt(dx*dx + dy*dy) < 15 || this.y < 20) {
            this.explode();
        }
    }

    explode() {
        if (this.exploded) return;
        this.exploded = true;
        this.alive = false;
        
        const firework = new Firework(this.x, this.y);
        fireworks.push(firework);
        flashes.push(new Flash(this.x, this.y));
    }

    draw(ctx) {
        if (this.trail.length > 1) {
            for (let i = 1; i < this.trail.length; i++) {
                const alpha = i / this.trail.length;
                ctx.beginPath();
                ctx.moveTo(this.trail[i-1].x, this.trail[i-1].y);
                ctx.lineTo(this.trail[i].x, this.trail[i].y);
                ctx.strokeStyle = `rgba(255,200,100,${alpha * 0.5})`;
                ctx.lineWidth = 2 * alpha;
                ctx.stroke();
            }
        }
        
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#ffdd44';
        ctx.fill();
        
        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, 10);
        gradient.addColorStop(0, 'rgba(255,200,50,0.8)');
        gradient.addColorStop(1, 'rgba(255,200,50,0)');
        ctx.beginPath();
        ctx.arc(this.x, this.y, 10, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
    }

    isDead() { return !this.alive; }
}

// ===== FLASH =====
class Flash {
    constructor(x, y) {
        this.x = x; this.y = y;
        this.life = 1;
    }

    update() { this.life -= 0.04; }

    draw(ctx) {
        if (this.life <= 0) return;
        const radius = 50 * (1 - this.life) + 10;
        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, radius);
        gradient.addColorStop(0, `rgba(255,255,255,${this.life * 0.8})`);
        gradient.addColorStop(0.5, `rgba(255,255,200,${this.life * 0.3})`);
        gradient.addColorStop(1, 'rgba(255,255,200,0)');
        ctx.beginPath();
        ctx.arc(this.x, this.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
    }

    isDead() { return this.life <= 0; }
}

// ===== PODA DE PARTÍCULAS =====
function enforceParticleLimit() {
    let total = getTotalParticles();
    
    if (total > CONFIG.SOFT_LIMIT) {
        let toRemove = total - CONFIG.MAX_PARTICLES;
        fireworks.sort((a, b) => a.age - b.age);
        
        for (const firework of fireworks) {
            if (toRemove <= 0) break;
            if (firework.particles.length < 20) {
                toRemove -= firework.particles.length;
                firework.particles = [];
            } else {
                const removeCount = Math.min(firework.particles.length - 10, toRemove);
                firework.particles.splice(0, removeCount);
                toRemove -= removeCount;
            }
        }
        fireworks = fireworks.filter(f => f.particles.length > 0);
    }
}

// ===== CREAR COHETE =====
function createRocket(x, y) {
    if (rockets.length >= CONFIG.MAX_ROCKETS) {
        const old = rockets.shift();
        old.alive = false;
        return;
    }
    if (getTotalParticles() > CONFIG.MAX_PARTICLES * 0.9) return;
    
    const startX = x + (Math.random() - 0.5) * 200;
    const targetX = x + (Math.random() - 0.5) * 150;
    const targetY = y + (Math.random() - 0.5) * 100;
    rockets.push(new Rocket(startX, targetX, Math.max(50, targetY)));
}

function createRandomFirework() {
    if (getTotalParticles() > CONFIG.MAX_PARTICLES * 0.8) return;
    const x = Math.random() * canvas.width * 0.6 + canvas.width * 0.2;
    const y = Math.random() * canvas.height * 0.5 + canvas.height * 0.1;
    createRocket(x, y);
}

// ===== EVENTOS =====
let mouseX = 0, mouseY = 0, isMouseDown = false;
let launchInterval = null;

canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    createRocket(e.clientX - rect.left, e.clientY - rect.top);
});

canvas.addEventListener('mousedown', (e) => {
    isMouseDown = true;
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
    createRocket(mouseX, mouseY);
    
    if (launchInterval) clearInterval(launchInterval);
    launchInterval = setInterval(() => {
        if (isMouseDown) {
            createRocket(mouseX + (Math.random() - 0.5) * 100, mouseY + (Math.random() - 0.5) * 80);
        }
    }, 150);
});

canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
});

canvas.addEventListener('mouseup', () => {
    isMouseDown = false;
    if (launchInterval) { clearInterval(launchInterval); launchInterval = null; }
});

canvas.addEventListener('mouseleave', () => {
    isMouseDown = false;
    if (launchInterval) { clearInterval(launchInterval); launchInterval = null; }
});

// ===== AUTO-LANZAMIENTO =====
let isAutoLaunching = false;
let autoLaunchInterval = null;

function toggleAutoLaunch() {
    if (isAutoLaunching) {
        clearInterval(autoLaunchInterval);
        isAutoLaunching = false;
        document.querySelector('#info p:first-child').textContent = '🎆 Haz clic para lanzar';
    } else {
        isAutoLaunching = true;
        document.querySelector('#info p:first-child').textContent = '🎆 Auto-lanzamiento activo';
        autoLaunchInterval = setInterval(() => {
            createRandomFirework();
            if (Math.random() > 0.7) setTimeout(createRandomFirework, 200);
        }, 2000);
    }
}

setTimeout(toggleAutoLaunch, 1000);

canvas.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    toggleAutoLaunch();
});

// ===== OCULTAR INFO =====
setTimeout(() => document.getElementById('info').classList.add('hidden'), 5000);
canvas.addEventListener('mousemove', () => {
    const info = document.getElementById('info');
    info.classList.remove('hidden');
    clearTimeout(info._hideTimeout);
    info._hideTimeout = setTimeout(() => info.classList.add('hidden'), 3000);
});

// ===== BUCLE PRINCIPAL =====
function animate() {
    // Update
    rockets.forEach(r => r.update());
    rockets = rockets.filter(r => !r.isDead());
    
    fireworks.forEach(f => f.update());
    fireworks = fireworks.filter(f => !f.isDead());
    
    flashes.forEach(f => f.update());
    flashes = flashes.filter(f => !f.isDead());
    
    // Poda
    enforceParticleLimit();
    
    // Draw
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawStars();
    rockets.forEach(r => r.draw(ctx));
    fireworks.forEach(f => f.draw(ctx));
    flashes.forEach(f => f.draw(ctx));
    
    // Stats
    const total = getTotalParticles();
    document.getElementById('particleCount').textContent = total;
    document.getElementById('stats').style.color = total > CONFIG.SOFT_LIMIT ? '#ff6b6b' : 'rgba(255,255,255,0.5)';
    
    requestAnimationFrame(animate);
}

animate();