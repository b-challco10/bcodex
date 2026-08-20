const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();
let time = 0;
// === SISTEMA DE PÉTALOS CAYENDO ===
const fallingPetals = [];

// Guardar los pétalos que ya están dibujados
function getTulipPetals() {
  const petalPositions = [
    // Cada pétalo: [x, y, rotación, color]
    { x: -12, y: -15, rot: 0, color: "#fff8eb" }, // trasero izquierdo
    { x: 12, y: -15, rot: 0, color: "#fff8eb" }, // trasero derecho
    { x: 0, y: -18, rot: 0, color: "#fff8eb" }, // central frontal
    { x: -6, y: -6, rot: -0.18, color: "#fff0d8" }, // intermedio izquierdo
    { x: 6, y: -6, rot: 0.18, color: "#fff0d8" }, // intermedio derecho
  ];

  return petalPositions;
}

class FallingPetal {
  constructor(x, y, rot, color) {
    this.isSettled = false;
    this.settleX = 0;
    this.settleY = 0;
    this.settleRotation = 0;
    this.scaleX = 1;
    this.scaleY = 1;
    this.x = x || canvas.width / 2 + (Math.random() - 0.5) * 50;
    this.y = y || canvas.height / 2 - 100 + (Math.random() - 0.5) * 20;
    this.size =
      (15 + Math.random() * 20) *
      Math.min(1, Math.min(canvas.width, canvas.height) / 650);
    this.rotation = rot || Math.random() * Math.PI * 2;
    this.rotationSpeed = (Math.random() - 0.5) * 0.02;
    this.fallSpeed = 0.5 + Math.random() * 1.2;
    this.swingSpeed = 0.01 + Math.random() * 0.02;
    this.swingAmount = 1 + Math.random() * 2;
    this.phase = Math.random() * Math.PI * 2;
    this.opacity = 0.7 + Math.random() * 0.3;
    this.color = color || ["#fff8eb", "#fff0d8"][Math.floor(Math.random() * 2)];
    this.originalX = this.x;
    this.originalY = this.y;
  }

  update() {
    this.y += this.fallSpeed;
    this.x +=
      Math.sin(this.phase + time * this.swingSpeed) * this.swingAmount * 0.4;
    this.rotation += this.rotationSpeed;
    this.phase += 0.01;

    if (this.y > canvas.height + 50) {
      this.reset();
    }
  }

  reset() {
    this.y = this.originalY - 50 - Math.random() * 80;
    this.x = this.originalX + (Math.random() - 0.5) * 20;
    this.fallSpeed = 0.5 + Math.random() * 1;
    this.size =
      (15 + Math.random() * 20) *
      Math.min(1, Math.min(canvas.width, canvas.height) / 650);
    this.rotation = Math.random() * Math.PI * 2;
  }

  draw(ctx) {
    ctx.save();
    ctx.globalAlpha = this.opacity;
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);
    ctx.scale(this.size / 30, this.size / 30);

    // Dibujar pétalo
    ctx.beginPath();
    ctx.moveTo(0, -15);
    ctx.bezierCurveTo(-20, -10, -25, 5, -10, 15);
    ctx.bezierCurveTo(-5, 10, 5, 10, 10, 15);
    ctx.bezierCurveTo(25, 5, 20, -10, 0, -15);
    ctx.closePath();
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.strokeStyle = "#e8d9c0";
    ctx.lineWidth = 0.5;
    ctx.stroke();
    ctx.restore();
  }
}

function initFallingPetals() {
  const petals = getTulipPetals();
  const flowerX = canvas.width / 2;
  const flowerY = canvas.height / 2 + 80;

  // Crear 2 pétalos de cada tipo (o el número que quieras)
  petals.forEach((petalInfo) => {
    for (let i = 0; i < 2; i++) {
      // Cambia el 2 por más o menos copias
      const petal = new FallingPetal(
        flowerX + petalInfo.x + (Math.random() - 0.5) * 20,
        flowerY + petalInfo.y - 50 - Math.random() * 100,
        petalInfo.rot + (Math.random() - 0.5) * 0.5,
        petalInfo.color,
      );
      petal.originalX = flowerX + petalInfo.x;
      petal.originalY = flowerY + petalInfo.y;
      fallingPetals.push(petal);
    }
  });
}

// Inicializar pétalos
initFallingPetals();
function drawTulip(x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const sway = Math.sin(time * 1.8) * 0.07; // intensidad del movimiento
  // === HOJAS CON ANIMACIÓN ===
  // Hoja izquierda
  ctx.save();
  ctx.translate(-8, 320);
  ctx.rotate(-0.15 + sway * 0.8); // más movimiento en la hoja izquierda
  ctx.beginPath();
  ctx.moveTo(0, 50);
  ctx.quadraticCurveTo(-25, -40, -22, -140);
  ctx.quadraticCurveTo(-35, -210, -18, -350);
  ctx.quadraticCurveTo(-5, -350, 18, -200);
  ctx.quadraticCurveTo(25, -50, 8, 20);
  ctx.closePath();
  ctx.fillStyle = "#3ab14f";
  ctx.fill();
  ctx.strokeStyle = "#246f39";
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.restore();
  // Hoja derecha
  ctx.save();
  ctx.translate(9, 320);
  ctx.rotate(0.15 + sway * 0.5); // menos movimiento en la hoja derecha
  ctx.beginPath();
  ctx.moveTo(0, 10);
  ctx.quadraticCurveTo(28, -45, 25, -155);
  ctx.quadraticCurveTo(38, -225, 15, -270);
  ctx.quadraticCurveTo(0, -235, -20, -125);
  ctx.quadraticCurveTo(-22, -55, -5, 20);
  ctx.closePath();
  ctx.fillStyle = "#3ab14f";
  ctx.fill();
  ctx.strokeStyle = "#246f39";
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.restore();
  // === PÉTALOS (sin cambios) ===
  // Pétalo trasero izquierdo
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(-12, -15);
  ctx.bezierCurveTo(-48, -38, -52, -98, -26, -150);
  ctx.bezierCurveTo(-13, -158, -8, -105, -0, -15);
  ctx.closePath();
  ctx.fillStyle = "#fff8eb";
  ctx.fill();
  ctx.strokeStyle = "#e8d9c0";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();
  // Pétalo trasero derecho
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(12, -15);
  ctx.bezierCurveTo(48, -38, 52, -98, 26, -150);
  ctx.bezierCurveTo(13, -158, 8, -105, 0, -15);
  ctx.closePath();
  ctx.fillStyle = "#fff8eb";
  ctx.fill();
  ctx.strokeStyle = "#e8d9c0";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();
  // Pétalo central frontal
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, -18);
  ctx.bezierCurveTo(-37, -45, -44, -105, -19, -155);
  ctx.bezierCurveTo(-6, -172, 6, -172, 19, -155);
  ctx.bezierCurveTo(44, -105, 37, -45, 0, -18);
  ctx.closePath();
  ctx.fillStyle = "#fff8eb";
  ctx.fill();
  ctx.strokeStyle = "#e8d9c0";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();
  // Pétalo intermedio izquierdo
  ctx.save();
  ctx.translate(-6, -6);
  ctx.rotate(-0.18);
  ctx.beginPath();
  ctx.moveTo(0, -18);
  ctx.bezierCurveTo(-39, -42, -48, -98, -17, -150);
  ctx.bezierCurveTo(-6, -157, 0, -110, 0, -18);
  ctx.closePath();
  ctx.fillStyle = "#fff0d8";
  ctx.fill();
  ctx.strokeStyle = "#e8d9c0";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();
  // Pétalo intermedio derecho
  ctx.save();
  ctx.translate(6, -6);
  ctx.rotate(0.18);
  ctx.beginPath();
  ctx.moveTo(0, -18);
  ctx.bezierCurveTo(39, -42, 48, -98, 17, -150);
  ctx.bezierCurveTo(6, -157, 0, -110, 0, -18);
  ctx.closePath();
  ctx.fillStyle = "#fff0d8";
  ctx.fill();
  ctx.strokeStyle = "#e8d9c0";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();
  ctx.restore();
}
function drawStem(x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.beginPath();
  ctx.moveTo(0, 350);
  ctx.quadraticCurveTo(-10, 160, 6, 0);
  ctx.lineWidth = 4.8;
  ctx.strokeStyle = "#2a7f3a";
  ctx.lineCap = "round";
  ctx.stroke();
  ctx.restore();
}
function drawGlass(x, y, w, h) {
  // Sombra del frasco
  ctx.shadowColor = "rgba(255,255,255,0.05)";
  ctx.shadowBlur = 30;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 0;
  // Forma del frasco
  roundTopRect(x, y, w, h, w / 2);
  // Gradiente interior mejorado
  const glass = ctx.createLinearGradient(x, y, x + w, y);
  glass.addColorStop(0, "rgba(255,255,255,0.25)");
  glass.addColorStop(0.15, "rgba(255,255,255,0.05)");
  glass.addColorStop(0.3, "rgba(255,255,255,0.02)");
  glass.addColorStop(0.7, "rgba(255,255,255,0.02)");
  glass.addColorStop(0.85, "rgba(255,255,255,0.05)");
  glass.addColorStop(1, "rgba(255,255,255,0.25)");
  ctx.fillStyle = glass;
  ctx.fill();
  // Borde del frasco con efecto de brillo
  ctx.shadowBlur = 0;
  ctx.strokeStyle = "rgba(255,255,255,0.7)";
  ctx.lineWidth = 3;
  ctx.stroke();
}
function roundTopRect(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x, y + h);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // =========================
  // CALCULAR ESCALA SEGURA
  // =========================
  const canvasSize = Math.min(canvas.width, canvas.height);
  
  // Escala para que quepa en cualquier pantalla
  let baseScale = canvasSize / 700; // 700 es el tamaño de referencia
  
  // Limitar entre 0.4 y 1.2
  baseScale = Math.min(Math.max(baseScale, 0.4), 1.2);
  
  // Escala final con margen de seguridad
  const finalScale = baseScale * 0.8;

  // =========================
  // FRASCO (con márgenes)
  // =========================
  const maxWidth = Math.min(430 * finalScale, canvas.width * 0.7);
  const maxHeight = maxWidth * 1.77;
  
  const w = Math.min(maxWidth, canvas.width * 0.7);
  const h = Math.min(maxHeight, canvas.height * 0.75);
  
  // Asegurar que el frasco no sea demasiado grande
  const finalW = Math.min(w, canvas.width * 0.7);
  const finalH = Math.min(h, canvas.height * 0.75);
  
  const x = canvas.width / 2 - finalW / 2;
  const y = canvas.height / 2 - finalH / 2.4;

  ctx.shadowBlur = 0;
  drawGlass(x, y, finalW, finalH);

  // =========================
  // FLOR (con escala segura)
  // =========================
  const flowerScale = Math.min(finalScale * 0.8, 1);
  
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2 + 20;
  
  drawStem(centerX, centerY, flowerScale);
  drawTulip(centerX, centerY + 80 * finalScale, flowerScale);

  // =========================
  // PÉTALOS CAYENDO
  // =========================
  fallingPetals.forEach((petal) => {
    petal.update();
    petal.draw(ctx);
  });

  time += 0.008;
  requestAnimationFrame(draw);
}
draw();
