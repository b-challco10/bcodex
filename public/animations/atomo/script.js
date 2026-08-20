import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// --- Configuración inicial ---
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050510);

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(8, 4, 12);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({ 
    antialias: true,
    alpha: false
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = false;
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

// Controles para interactuar
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.autoRotate = true;
controls.autoRotateSpeed = 1.2;
controls.enableZoom = true;
controls.target.set(0, 0, 0);

// --- Luces (tonos azules) ---
const ambientLight = new THREE.AmbientLight(0x1a2a4a);
scene.add(ambientLight);

const dirLight = new THREE.DirectionalLight(0x4488ff, 1.2);
dirLight.position.set(5, 10, 7);
scene.add(dirLight);

const backLight = new THREE.DirectionalLight(0x2266ff, 0.8);
backLight.position.set(-5, 0, -10);
scene.add(backLight);

const pointLight = new THREE.PointLight(0x00aaff, 1.5, 25);
pointLight.position.set(2, 3, 4);
scene.add(pointLight);

const bottomLight = new THREE.PointLight(0x0066ff, 0.8, 20);
bottomLight.position.set(0, -5, 0);
scene.add(bottomLight);

// --- Elementos del átomo ---

// 1. Núcleo
const nucleusGeo = new THREE.SphereGeometry(1.2, 64, 64);
const nucleusMat = new THREE.MeshStandardMaterial({
    color: 0x01072d,
    emissive: 0x01072d,
    roughness: 0.2,
    metalness: 0.3,
    emissiveIntensity: 1.5
});
const nucleus = new THREE.Mesh(nucleusGeo, nucleusMat);
scene.add(nucleus);

// Núcleo interno
const innerNucleusGeo = new THREE.SphereGeometry(0.6, 32, 32);
const innerNucleusMat = new THREE.MeshBasicMaterial({
    color: 0x66ddff,
    transparent: true,
    opacity: 0.9
});
const innerNucleus = new THREE.Mesh(innerNucleusGeo, innerNucleusMat);
scene.add(innerNucleus);

// 2. Electrones
const electronMaterial = new THREE.MeshStandardMaterial({
    color: 0x145cd7,
    emissive: 0x145cd7,
    roughness: 0.1,
    metalness: 0.4,
    emissiveIntensity: 0.8
});

function createElectron(radius, speed, offsetY, colorVariant = 0) {
    const group = new THREE.Group();

    const sphereGeo = new THREE.SphereGeometry(0.25, 16, 16);
    const sphereMat = electronMaterial.clone();
    if (colorVariant === 1) sphereMat.color.setHex(0x88ddff);
    else if (colorVariant === 2) sphereMat.color.setHex(0x44aaff);
    sphereMat.emissive.setHex(0x0066ff);
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    sphere.position.x = radius;
    group.add(sphere);

    // Glow
    const glowGeo = new THREE.SphereGeometry(0.12, 8, 8);
    const glowMat = new THREE.MeshBasicMaterial({
        color: 0x88ddff,
        transparent: true,
        opacity: 0.8
    });
    const glow = new THREE.Mesh(glowGeo, glowMat);
    glow.position.x = radius + 0.15;
    group.add(glow);

    // Anillo de órbita
    const ringGeo = new THREE.TorusGeometry(radius, 0.02, 16, 64);
    const ringMat = new THREE.MeshStandardMaterial({
        color: 0x4488ff,
        emissive: 0x2266cc,
        transparent: true,
        opacity: 0.4,
        side: THREE.DoubleSide
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    group.add(ring);

    // Anillo secundario
    const ring2Geo = new THREE.TorusGeometry(radius + 0.1, 0.008, 8, 64);
    const ring2Mat = new THREE.MeshBasicMaterial({
        color: 0x66aaff,
        transparent: true,
        opacity: 0.2,
        side: THREE.DoubleSide
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = Math.PI / 2;
    group.add(ring2);

    group.position.y = offsetY;
    group.rotation.x = Math.random() * Math.PI * 0.5;
    group.rotation.z = Math.random() * Math.PI * 0.5;

    group.userData = {
        speed: speed,
        angle: Math.random() * Math.PI * 2,
        radius: radius,
        offsetY: offsetY
    };

    return group;
}

const electronGroups = [];

const e1 = createElectron(2.8, 0.8, 0, 0);
scene.add(e1);
electronGroups.push(e1);

const e2 = createElectron(3.2, 0.6, 0.5, 1);
e2.rotation.x = 0.8;
e2.rotation.z = 0.3;
scene.add(e2);
electronGroups.push(e2);

const e3 = createElectron(2.5, 1.0, -0.4, 2);
e3.rotation.x = -0.6;
e3.rotation.z = 0.9;
scene.add(e3);
electronGroups.push(e3);

const e4 = createElectron(3.8, 1.4, 0.2, 0);
e4.rotation.x = 0.2;
e4.rotation.z = -0.7;
scene.add(e4);
electronGroups.push(e4);

const e5 = createElectron(1.8, 1.8, -0.3, 1);
e5.rotation.x = 1.2;
e5.rotation.z = 0.1;
scene.add(e5);
electronGroups.push(e5);

// 3. Partículas de fondo (estrellas)
const starsGeometry = new THREE.BufferGeometry();
const starsCount = 3000;
const starsPositions = new Float32Array(starsCount * 3);
const starsColors = new Float32Array(starsCount * 3);
for (let i = 0; i < starsCount * 3; i += 3) {
    const r = 40 + Math.random() * 40;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos((Math.random() * 2) - 1);
    starsPositions[i] = r * Math.sin(phi) * Math.cos(theta);
    starsPositions[i + 1] = r * Math.sin(phi) * Math.sin(theta);
    starsPositions[i + 2] = r * Math.cos(phi);

    const blueIntensity = 0.5 + Math.random() * 0.5;
    starsColors[i] = 0.3 + Math.random() * 0.3;
    starsColors[i + 1] = 0.5 + Math.random() * 0.5;
    starsColors[i + 2] = 0.8 + Math.random() * 0.2;
}
starsGeometry.setAttribute('position', new THREE.BufferAttribute(starsPositions, 3));
starsGeometry.setAttribute('color', new THREE.BufferAttribute(starsColors, 3));

const starsMaterial = new THREE.PointsMaterial({
    size: 0.2,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending,
    vertexColors: true
});
const stars = new THREE.Points(starsGeometry, starsMaterial);
scene.add(stars);

// Partículas de polvo
const dustGeo = new THREE.BufferGeometry();
const dustCount = 600;
const dustPositions = new Float32Array(dustCount * 3);
const dustColors = new Float32Array(dustCount * 3);
for (let i = 0; i < dustCount * 3; i += 3) {
    const r = 2.5 + Math.random() * 5;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos((Math.random() * 2) - 1);
    dustPositions[i] = r * Math.sin(phi) * Math.cos(theta);
    dustPositions[i + 1] = r * Math.sin(phi) * Math.sin(theta);
    dustPositions[i + 2] = r * Math.cos(phi);

    dustColors[i] = 0.3 + Math.random() * 0.3;
    dustColors[i + 1] = 0.5 + Math.random() * 0.5;
    dustColors[i + 2] = 0.8 + Math.random() * 0.2;
}
dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
dustGeo.setAttribute('color', new THREE.BufferAttribute(dustColors, 3));

const dustMat = new THREE.PointsMaterial({
    size: 0.06,
    transparent: true,
    opacity: 0.5,
    blending: THREE.AdditiveBlending,
    vertexColors: true
});
const dust = new THREE.Points(dustGeo, dustMat);
scene.add(dust);

// 4. Halos
const haloGeo = new THREE.SphereGeometry(1.8, 32, 32);
const haloMat = new THREE.MeshBasicMaterial({
    color: 0x0066ff,
    transparent: true,
    opacity: 0.08,
    wireframe: true
});
const halo = new THREE.Mesh(haloGeo, haloMat);
scene.add(halo);

const halo2Geo = new THREE.SphereGeometry(2.2, 32, 32);
const halo2Mat = new THREE.MeshBasicMaterial({
    color: 0x4488ff,
    transparent: true,
    opacity: 0.05,
    wireframe: true
});
const halo2 = new THREE.Mesh(halo2Geo, halo2Mat);
scene.add(halo2);

// --- Animación ---
let clock = new THREE.Clock();

function animate() {
    const delta = clock.getDelta();

    electronGroups.forEach((group) => {
        const data = group.userData;
        data.angle += data.speed * delta * 1.5;
        group.rotation.y = data.angle;
    });

    innerNucleus.rotation.x += 0.003;
    innerNucleus.rotation.y += 0.005;

    halo.rotation.x += 0.001;
    halo.rotation.y += 0.002;
    halo2.rotation.x -= 0.001;
    halo2.rotation.y += 0.001;

    stars.rotation.y += 0.0001;
    stars.rotation.x += 0.00005;
    dust.rotation.y += 0.0005;
    dust.rotation.x += 0.0003;

    controls.update();
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
}

animate();

// --- Responsive ---
window.addEventListener('resize', onWindowResize, false);
function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}