const canvas = document.getElementById('pastelCanvas');
const ctx = canvas.getContext('2d');

const W = canvas.width;
const H = canvas.height;

// Posiciones de las velas (x, topY de la mecha)
const velas = [
  { x: W / 2 - 45, y: 118 },
  { x: W / 2,      y: 108 },
  { x: W / 2 + 45, y: 118 }
];

// --- Funciones de dibujo del pastel ---

function dibujarSombra() {
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(W / 2, 358, 140, 12, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  ctx.fill();
  ctx.restore();
}

function dibujarBase() {
  // Plato/base marrón oscuro
  ctx.fillStyle = '#5b3a29';
  redondearRect(70, 345, 260, 12, 4);
  ctx.fill();
}

function redondearRect(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function dibujarOndaFrosting(x, y, w, amplitud, color) {
  // Dibuja una franja rosa ondulada (efecto goteo/frosting)
  const olas = 6;
  const anchoOla = w / olas;
  ctx.beginPath();
  ctx.moveTo(x, y);
  for (let i = 0; i < olas; i++) {
    const cx = x + anchoOla * i + anchoOla / 2;
    const cy = y + (i % 2 === 0 ? amplitud : -amplitud * 0.3);
    const ex = x + anchoOla * (i + 1);
    ctx.quadraticCurveTo(cx, cy, ex, y);
  }
  ctx.lineTo(x + w, y + 34);
  ctx.lineTo(x, y + 34);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function dibujarFresa(x, y) {
  ctx.save();
  ctx.translate(x, y);
  // cuerpo
  ctx.beginPath();
  ctx.moveTo(0, -6);
  ctx.bezierCurveTo(6, -6, 8, 2, 0, 8);
  ctx.bezierCurveTo(-8, 2, -6, -6, 0, -6);
  ctx.fillStyle = '#e8384f';
  ctx.fill();
  // semillitas
  ctx.fillStyle = '#ffd9a0';
  for (let i = -3; i <= 3; i += 3) {
    ctx.beginPath();
    ctx.ellipse(i * 0.7, i * 0.4, 0.8, 1.2, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // hoja
  ctx.beginPath();
  ctx.moveTo(-4, -6);
  ctx.lineTo(0, -11);
  ctx.lineTo(4, -6);
  ctx.lineTo(0, -8);
  ctx.closePath();
  ctx.fillStyle = '#3fae5a';
  ctx.fill();
  ctx.restore();
}

function dibujarPiso(x, y, w, h, colorCrema, colorFrosting) {
  // Cuerpo crema del piso
  ctx.fillStyle = colorCrema;
  redondearRect(x, y, w, h, 8);
  ctx.fill();

  // Franja de frosting ondulada arriba
  dibujarOndaFrosting(x, y - 6, w, 10, colorFrosting);

  // Línea de frosting rosa fuerte a media altura
  ctx.beginPath();
  ctx.moveTo(x + 6, y + h * 0.55);
  ctx.bezierCurveTo(x + w * 0.25, y + h * 0.55 - 8, x + w * 0.75, y + h * 0.55 + 8, x + w - 6, y + h * 0.55);
  ctx.strokeStyle = '#ff8fb3';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.stroke();
}

function dibujarPastel() {
  dibujarSombra();
  dibujarBase();

  // Piso inferior (más grande)
  dibujarPiso(70, 260, 260, 85, '#fff3d9', '#ffb6c8');

  // Piso superior (más pequeño)
  dibujarPiso(120, 172, 160, 88, '#fff3d9', '#ffb6c8');

  // Fresas sobre el piso inferior
  dibujarFresa(100, 285);
  dibujarFresa(160, 292);
  dibujarFresa(240, 285);
  dibujarFresa(300, 292);

  // Fresas sobre el piso superior
  dibujarFresa(140, 196);
  dibujarFresa(200, 202);
  dibujarFresa(260, 196);
}

function dibujarVela(x, yTop) {
  const alturaVela = 45;
  // Cuerpo de la vela con rayas
  ctx.save();
  ctx.fillStyle = '#ffffff';
  redondearRect(x - 5, yTop, 10, alturaVela, 2);
  ctx.fill();

  ctx.strokeStyle = '#ff6f91';
  ctx.lineWidth = 2;
  for (let i = -3; i <= 3; i += 3) {
    ctx.beginPath();
    ctx.moveTo(x + i, yTop);
    ctx.lineTo(x + i, yTop + alturaVela);
    ctx.stroke();
  }

  // Mecha
  ctx.beginPath();
  ctx.moveTo(x, yTop);
  ctx.lineTo(x, yTop - 8);
  ctx.strokeStyle = '#4a3728';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();
}

// --- Animación de la llama ---

let tiempo = 0;

function dibujarLlama(x, y) {
  tiempo += 0.04;

  // Parpadeo suave con seno + un poco de aleatoriedad
  const parpadeo = Math.sin(tiempo + x) * 2 + (Math.random() - 0.5) * 1.5;
  const inclinacion = Math.sin(tiempo * 0.7 + x * 0.1) * 2;

  const altoLlama = 16 + parpadeo * 0.4;

  ctx.save();
  ctx.translate(x + inclinacion, y - 8);

  // Resplandor exterior
  const gradienteExterior = ctx.createRadialGradient(0, -altoLlama / 2, 1, 0, -altoLlama / 2, altoLlama);
  gradienteExterior.addColorStop(0, 'rgba(255, 200, 80, 0.5)');
  gradienteExterior.addColorStop(1, 'rgba(255, 200, 80, 0)');
  ctx.fillStyle = gradienteExterior;
  ctx.beginPath();
  ctx.ellipse(0, -altoLlama / 2, altoLlama * 8, altoLlama * 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Llama exterior (naranja)
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-7, -altoLlama * 0.4, -6, -altoLlama * 1, 0, -altoLlama);
  ctx.bezierCurveTo(6, -altoLlama * 0.8, 7, -altoLlama * 0.4, 0, 0);
  const gradienteLlama = ctx.createLinearGradient(0, 0, 0, -altoLlama);
  gradienteLlama.addColorStop(0, '#ff9d2f');
  gradienteLlama.addColorStop(0.6, '#ffb347');
  gradienteLlama.addColorStop(1, '#fff3b0');
  ctx.fillStyle = gradienteLlama;
  ctx.fill();

  // Núcleo interior (amarillo/azulado en la base)
  ctx.beginPath();
  ctx.moveTo(0, -1);
  ctx.bezierCurveTo(-3, -altoLlama * 0.3, -2.5, -altoLlama * 0.55, 0, -altoLlama * 0.65);
  ctx.bezierCurveTo(2.5, -altoLlama * 0.55, 3, -altoLlama * 0.3, 0, -1);
  ctx.fillStyle = '#fff8dc';
  ctx.fill();

  ctx.restore();
}

// --- Bucle de animación ---

function animar() {
  ctx.clearRect(0, 0, W, H);

  dibujarPastel();
  velas.forEach(v => dibujarVela(v.x, v.y));
  velas.forEach(v => dibujarLlama(v.x, v.y));

  requestAnimationFrame(animar);
}

animar();