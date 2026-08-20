import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050510);
const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
);
camera.position.set(0, 8, 15);
camera.lookAt(0, 0, 0);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;
document.body.appendChild(renderer.domElement);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.autoRotate = false;
controls.enableZoom = true;
controls.zoomSpeed = 1.2;
controls.rotateSpeed = 0.8;
controls.maxPolarAngle = Math.PI / 2;
controls.minDistance = 3;
controls.maxDistance = 30;
const composer = new EffectComposer(renderer);
const renderPass = new RenderPass(scene, camera);
composer.addPass(renderPass);
const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  0.6, 
  0.2, 
  0.1, 
);
composer.addPass(bloomPass);
function crearGalaxia() {
  const grupo = new THREE.Group();
  const colores = [
    new THREE.Color(0x66ccff),
    new THREE.Color(0x99ffff),
    new THREE.Color(0x88aaff),
    new THREE.Color(0xff66cc),
    new THREE.Color(0xcc88ff),
  ];
  const numEstrellas = 10000;
  const radioGalaxia = 5;
  const grosorGalaxia = 1.2;
  const brazos = 4;
  const torsion = 1.5;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(numEstrellas * 3);
  const colors = new Float32Array(numEstrellas * 3);
  const sizes = new Float32Array(numEstrellas);
  for (let i = 0; i < numEstrellas; i++) {
    const r = Math.random() * radioGalaxia;
    const angulo = Math.random() * Math.PI * 2;
    const anguloTorsion = r * torsion;
    const anguloFinal = angulo + anguloTorsion;
    const probabilidadBrazo = Math.sin(angulo * brazos) * 0.5 + 0.5;
    const radioAjustado = r * (0.3 + 0.7 * probabilidadBrazo);
    const x = Math.cos(anguloFinal) * radioAjustado * 1.5;
    const z = Math.sin(anguloFinal) * radioAjustado * 1.8;
    const alturaFactor = 1 - (r / radioGalaxia) * 0.5;
    const y = (Math.random() - 0.5) * grosorGalaxia * 0.3 * alturaFactor;
    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;

    // Color según distancia al centro
    const colorIndex = Math.floor(Math.random() * colores.length);
    const color = colores[colorIndex].clone();

    // Brillo según distancia
    const brillo = 0.5 + 0.5 * (1 - r / radioGalaxia);
    color.multiplyScalar(brillo + 0.3);

    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;

    // Tamaño variable
    sizes[i] = 0.03 + Math.random() * 0.08;
  }

  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));

  // Crear textura para las estrellas
  const canvas = document.createElement("canvas");
  canvas.width = 40;
  canvas.height = 40;
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
  gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
  gradient.addColorStop(0.3, "rgba(255, 255, 255, 0.8)");
  gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 40, 40);
  const texture = new THREE.CanvasTexture(canvas);

  const material = new THREE.PointsMaterial({
    size: 0.12,
    map: texture,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    transparent: true,
    vertexColors: true,
    sizeAttenuation: true,
    opacity: 0.9,
  });

  const puntos = new THREE.Points(geometry, material);
  grupo.add(puntos);

  // Núcleo brillante
  const nucleoGeometry = new THREE.BufferGeometry();
  const nucleoCount = 500;
  const nucleoPos = new Float32Array(nucleoCount * 3);
  const nucleoCol = new Float32Array(nucleoCount * 3);

  for (let i = 0; i < nucleoCount; i++) {
    const r = Math.random() * 0.8;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.random() * Math.PI * 2;

    nucleoPos[i * 3] = r * Math.sin(theta) * Math.cos(phi);
    nucleoPos[i * 3 + 1] = r * Math.sin(theta) * Math.sin(phi) * 0.3;
    nucleoPos[i * 3 + 2] = r * Math.cos(theta);

    const color = new THREE.Color(0xffaa66);
    const brillo = 0.8 + Math.random() * 0.2;
    nucleoCol[i * 3] = color.r * brillo;
    nucleoCol[i * 3 + 1] = color.g * brillo * 0.7;
    nucleoCol[i * 3 + 2] = color.b * brillo * 0.3;
  }

  nucleoGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(nucleoPos, 3),
  );
  nucleoGeometry.setAttribute("color", new THREE.BufferAttribute(nucleoCol, 3));

  const nucleoMaterial = new THREE.PointsMaterial({
    size: 0.08,
    map: texture,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    transparent: true,
    vertexColors: true,
    sizeAttenuation: true,
    opacity: 0.8,
  });

  const nucleo = new THREE.Points(nucleoGeometry, nucleoMaterial);
  grupo.add(nucleo);

  return grupo;
}

const galaxia = crearGalaxia();
scene.add(galaxia);

// ============ ESTRELLAS DE FONDO ============
function crearEstrellasFondo() {
  const geometry = new THREE.BufferGeometry();
  const count = 3000;
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 200;
  }

  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.1,
    transparent: true,
    opacity: 0.6,
    sizeAttenuation: true,
  });

  return new THREE.Points(geometry, material);
}

scene.add(crearEstrellasFondo());

// ============ ANIMACIÓN ============
let time = 0;

function animar() {
  time += 0.002;

  // Rotación lenta de la galaxia
  galaxia.rotation.y += 0.001;

  // Leve oscilación
  galaxia.rotation.x = Math.sin(time * 0.1) * 0.02;
  galaxia.rotation.z = Math.cos(time * 0.1) * 0.02;

  controls.update();
  composer.render();
  requestAnimationFrame(animar);
}

animar();

// ============ REDIMENSIONAR ============
window.addEventListener("resize", () => {
  const width = window.innerWidth;
  const height = window.innerHeight;
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
  composer.setSize(width, height);
});
