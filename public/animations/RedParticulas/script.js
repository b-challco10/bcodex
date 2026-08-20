const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// ============ REDIMENSIONAR ============
window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// ============ CONFIGURACIÓN ============
const atraccionFuerza = 0.1;  // Fuerza del imán

// ============ PARTÍCULAS Y MOUSE ============
const particulas = [];
const mouse = {
    x: canvas.width / 2,
    y: canvas.height / 2
};

// ============ EVENTOS ============
window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

// ============ COLOR ALEATORIO ============
function colorAleatorio() {
    const colores = [
        "#66ccff",
        "#99ffff",
        "#88aaff",
        "#ff66cc",
        "#cc88ff",
        "#ffaa66"
    ];
    return colores[Math.floor(Math.random() * colores.length)];
}

// ============ CLASE PARTÍCULA ============
class Particula {
    constructor() {
        this.x = Math.random()*canvas.width;
        this.y = Math.random()*canvas.height;
        this.radio = Math.random()*4+2;
        this.velocidadX = (Math.random()-0.5)*3; 
        this.velocidadY = (Math.random()-0.5)*3;
        this.color = colorAleatorio();
        this.origenX = this.x;
        this.origenY = this.y;
    }
    dibujar() {
        ctx.beginPath();
        ctx.fillStyle = this.color;
        ctx.arc(this.x, this.y, this.radio, 0, Math.PI*2);
        ctx.fill();
    }
    mover() {
        const dx = mouse.x-this.x;
        const dy = mouse.y-this.y;
        const distancia = Math.sqrt(dx*dx+dy*dy);
        if (distancia < 200 && distancia > 1) {
            const fuerza = atraccionFuerza / (distancia * 0.05 + 1);
            this.velocidadX+=(dx/distancia)*fuerza;
            this.velocidadY+=(dy/distancia)*fuerza;
        }
        this.x+=this.velocidadX;
        this.y+=this.velocidadY;
        if (this.x>canvas.width || this.x<0) {
            this.velocidadX *= -0.9;
        }
        if (this.y>canvas.height || this.y<0) {
            this.velocidadY *= -0.9;
        }
        const velocidadTotal = Math.sqrt(this.velocidadX ** 2 + this.velocidadY ** 2);
        if (velocidadTotal > 5) {
            this.velocidadX=(this.velocidadX/velocidadTotal)*5;
            this.velocidadY=(this.velocidadY/velocidadTotal)*5;
        }
        this.velocidadX*=0.995;
        this.velocidadY*=0.995;
        if (Math.abs(this.velocidadX) < 0.01 && Math.abs(this.velocidadY) < 0.01) {
            this.velocidadX+=(Math.random()-0.5)*0.5;
            this.velocidadY+=(Math.random()-0.5)*0.5;
        }
    }
}

// ============ DISTANCIA ============
function distancia(p1, p2) {
    const dx = p1.x - p2.x;
    const dy = p1.y - p2.y;
    return Math.sqrt(dx * dx + dy * dy);
}

// ============ CREAR PARTÍCULAS ============
for (let i = 0; i < 100; i++) {
    particulas.push(new Particula());
}

// ============ ANIMACIÓN ============
function animar() {
    // Limpiar con opacidad para efecto de estela
    ctx.fillStyle = "rgba(0, 0, 0, 0.1)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // ========== MOVER Y DIBUJAR PARTÍCULAS ==========
    for (const p of particulas) {
        p.mover();
        p.dibujar();
    }

    // ========== DIBUJAR LÍNEAS ==========
    for (let i = 0; i < particulas.length; i++) {
        for (let j = i + 1; j < particulas.length; j++) {
            const p1 = particulas[i];
            const p2 = particulas[j];
            const d = distancia(p1, p2);
            
            if (d < 120) {
                const alpha = 1 - d / 120;
                ctx.globalAlpha = alpha * 0.5;
                ctx.beginPath();
                ctx.strokeStyle = "#66ccff";
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.stroke();
                ctx.globalAlpha = 1;
            }
        }
    }

    requestAnimationFrame(animar);
}

animar();