import "./style.css";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 2, 7);
const renderer = new THREE.WebGLRenderer({antialias: true});
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);
const controls = new OrbitControls(camera, renderer.domElement);
let cameraTargetPosition = new THREE.Vector3();
let controlsTargetPosition = new THREE.Vector3();
let isMovingCamera = false;
const cameraSpeed = 0.03;
controls.enableDamping = true;
const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(ambientLight);
const directionalLight = new THREE.DirectionalLight(0xffffff, 3);
directionalLight.position.set(0, 0, 0);
scene.add(directionalLight);
const textureLoader = new THREE.TextureLoader();
const earthTexture = textureLoader.load("textures/8k_earth_daymap.jpg");
const moonTexture = textureLoader.load("textures/8k_moon.jpg");
const starsTexture = textureLoader.load("textures/8k_stars.jpg");
const sunTexture = textureLoader.load("textures/8k_sun.jpg");
scene.background = starsTexture;
//tierra
const earthGeometry = new THREE.SphereGeometry(0.5, 64, 64);
const earthMaterial = new THREE.MeshStandardMaterial({
  map: earthTexture});
const earth=new THREE.Mesh(earthGeometry, earthMaterial);
const earthOrbit=new THREE.Object3D();
scene.add(earthOrbit);
earth.position.x=12;
earthOrbit.add(earth);
// luna
const moonOrbit=new THREE.Object3D();
scene.add(moonOrbit);
const moonGeometry=new THREE.SphereGeometry(0.12, 32, 32);
const moonMaterial=new THREE.MeshStandardMaterial({
  map:moonTexture});
const moon=new THREE.Mesh(moonGeometry, moonMaterial);
earth.add(moonOrbit);
moon.position.set(1,0,0);
moonOrbit.add(moon);
//sol
const sunGeometry=new THREE.SphereGeometry(3, 64, 64);
const sunMaterial=new THREE.MeshBasicMaterial({
  map:sunTexture});
const sun=new THREE.Mesh(sunGeometry, sunMaterial);
sun.position.set(0, 0, 0);
scene.add(sun);
// mercurio
const mercuryTexture = textureLoader.load("textures/8k_mercury.jpg");
const mercuryGeometry = new THREE.SphereGeometry(0.25, 32, 32);
const mercuryMaterial = new THREE.MeshStandardMaterial({
  map: mercuryTexture});
const mercury = new THREE.Mesh(mercuryGeometry, mercuryMaterial);
const mercuryOrbit = new THREE.Object3D();
scene.add(mercuryOrbit);
mercury.position.x=6;
mercuryOrbit.add(mercury);

// venus
const venusTexture = textureLoader.load("textures/4k_venus_atmosphere.jpg");
const venusGeometry = new THREE.SphereGeometry(0.45, 32, 32);
const venusMaterial = new THREE.MeshStandardMaterial({
  map: venusTexture});
const venus = new THREE.Mesh(venusGeometry, venusMaterial);
const venusOrbit = new THREE.Object3D();
scene.add(venusOrbit);
venus.position.x=9;
venusOrbit.add(venus);
// marte
const marsTexture = textureLoader.load("textures/8k_mars.jpg");
const marsGeometry = new THREE.SphereGeometry(0.35, 32, 32);
const marsMaterial = new THREE.MeshStandardMaterial({
  map: marsTexture});
const mars = new THREE.Mesh(marsGeometry, marsMaterial);
const marsOrbit = new THREE.Object3D();
scene.add(marsOrbit);
mars.position.x=15;
marsOrbit.add(mars);
// jupiter
const jupiterTexture = textureLoader.load("textures/8k_jupiter.jpg");
const jupiterGeometry = new THREE.SphereGeometry(1.3, 32, 32);
const jupiterMaterial = new THREE.MeshStandardMaterial({
  map: jupiterTexture});
const jupiter = new THREE.Mesh(jupiterGeometry, jupiterMaterial);
const jupiterOrbit = new THREE.Object3D();
scene.add(jupiterOrbit);
jupiter.position.x=22;
jupiterOrbit.add(jupiter);
// saturno
const saturnTexture = textureLoader.load("textures/8k_saturn.jpg");
const saturnGeometry = new THREE.SphereGeometry(1.1, 32, 32);
const saturnMaterial = new THREE.MeshStandardMaterial({
  map: saturnTexture});
const saturn = new THREE.Mesh(saturnGeometry, saturnMaterial);
const saturnOrbit = new THREE.Object3D();
scene.add(saturnOrbit);
saturn.position.x=30;
saturnOrbit.add(saturn);
//anillos de saturno
const saturnRingTexture = textureLoader.load("textures/8k_saturn_ring_alpha.png");
const ringGeometry = new THREE.RingGeometry(1.4, 2.5, 64);
const ringMaterial = new THREE.MeshBasicMaterial({
  map: saturnRingTexture,
  side: THREE.DoubleSide,
  transparent: true});
const ring = new THREE.Mesh(ringGeometry, ringMaterial);
ring.rotation.x = Math.PI / 2.3;
saturn.add(ring);

// urano
const uranusTexture = textureLoader.load("textures/2k_uranus.jpg");
const uranusGeometry = new THREE.SphereGeometry(0.9, 32, 32);
const uranusMaterial = new THREE.MeshStandardMaterial({
  map: uranusTexture});
const uranus = new THREE.Mesh(uranusGeometry, uranusMaterial);
const uranusOrbit = new THREE.Object3D();
scene.add(uranusOrbit);
uranus.position.x=38;
uranusOrbit.add(uranus);
// neptuno
const neptuneTexture = textureLoader.load("textures/2k_neptune.jpg");
const neptuneGeometry = new THREE.SphereGeometry(0.85, 32, 32);
const neptuneMaterial = new THREE.MeshStandardMaterial({
  map: neptuneTexture});
const neptune = new THREE.Mesh(neptuneGeometry, neptuneMaterial);
const neptuneOrbit = new THREE.Object3D();
scene.add(neptuneOrbit);
neptune.position.x=46;
neptuneOrbit.add(neptune);
// pluto
const plutoTexture = textureLoader.load("textures/Pluto_Made.webp");
const plutoGeometry = new THREE.SphereGeometry(0.15, 32, 32);
const plutoMaterial = new THREE.MeshStandardMaterial({
  map: plutoTexture});
const pluto = new THREE.Mesh(plutoGeometry, plutoMaterial);
const plutoOrbit = new THREE.Object3D();
scene.add(plutoOrbit);
pluto.position.x=54;
plutoOrbit.add(pluto);

const planetInfo = {
    mercurio:{
        nombre:"☿ Mercurio",
        diametro:"4 879 km",
        distancia:"57,9 millones km",
        gravedad:"3.7 m/s²",
        dia:"58.6 días",
        anio:"88 días",
        satelites:"0"
    },

    venus:{
        nombre:"♀ Venus",
        diametro:"12 104 km",
        distancia:"108,2 millones km",
        gravedad:"8.87 m/s²",
        dia:"243 días",
        anio:"225 días",
        satelites:"0"
    },

    tierra:{
        nombre:"🌍 Tierra",
        diametro:"12 742 km",
        distancia:"149,6 millones km",
        gravedad:"9.81 m/s²",
        dia:"24 horas",
        anio:"365 días",
        satelites:"1"
    },

    marte:{
        nombre:"♂ Marte",
        diametro:"6 779 km",
        distancia:"227,9 millones km",
        gravedad:"3.71 m/s²",
        dia:"24.6 horas",
        anio:"687 días",
        satelites:"2"
    },

    jupiter:{
        nombre:"♃ Júpiter",
        diametro:"139 820 km",
        distancia:"778 millones km",
        gravedad:"24.79 m/s²",
        dia:"9.9 horas",
        anio:"11.86 años",
        satelites:"95"
    },

    saturno:{
        nombre:"♄ Saturno",
        diametro:"116 460 km",
        distancia:"1 434 millones km",
        gravedad:"10.44 m/s²",
        dia:"10.7 horas",
        anio:"29.4 años",
        satelites:"146"
    },

    urano:{
        nombre:"♅ Urano",
        diametro:"50 724 km",
        distancia:"2 871 millones km",
        gravedad:"8.69 m/s²",
        dia:"17.2 horas",
        anio:"84 años",
        satelites:"28"
    },

    neptuno:{
        nombre:"♆ Neptuno",
        diametro:"49 244 km",
        distancia:"4 495 millones km",
        gravedad:"11.15 m/s²",
        dia:"16 horas",
        anio:"164.8 años",
        satelites:"16"
    },

    pluton:{
        nombre:"♇ Plutón",
        diametro:"2 377 km",
        distancia:"5 906 millones km",
        gravedad:"0.62 m/s²",
        dia:"6.4 días",
        anio:"248 años",
        satelites:"5"
    }

};

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
let exploringPlanet = false;
function mostrarInformacion(info){
    document.getElementById("planetName").textContent = info.nombre;
    document.getElementById("diametro").textContent = info.diametro;
    document.getElementById("distancia").textContent = info.distancia;
    document.getElementById("gravedad").textContent = info.gravedad;
    document.getElementById("dia").textContent = info.dia;
    document.getElementById("anio").textContent = info.anio;
    document.getElementById("satelites").textContent = info.satelites;
    document.getElementById("infoPanel")
        .classList.add("visible");
}
function viajarAlPlaneta(planeta, distancia = 3) {
    exploringPlanet = true;
    const posicion = new THREE.Vector3();
    planeta.getWorldPosition(posicion);

    // Dirección desde el planeta hacia la cámara
    const direccion = camera.position
        .clone()
        .sub(posicion)
        .normalize();

    cameraTargetPosition.copy(
        posicion.clone().add(
            direccion.multiplyScalar(distancia)
        )
    );

    controlsTargetPosition.copy(posicion);

    isMovingCamera = true;
}

let simulationRunning = true;
function animate() {
  requestAnimationFrame(animate);
  if (isMovingCamera) {

    // mover cámara
    camera.position.lerp(cameraTargetPosition, cameraSpeed);

    // mover el punto donde mira OrbitControls
    controls.target.lerp(controlsTargetPosition, cameraSpeed);

    // comprobar si llegó
    if (camera.position.distanceTo(cameraTargetPosition) < 0.05) {

        camera.position.copy(cameraTargetPosition);
        controls.target.copy(controlsTargetPosition);

        isMovingCamera = false;
        if (exploringPlanet) {
    simulationRunning = false;
}
    }

}
  controls.update();
  renderer.render(scene, camera);
if(simulationRunning){

    earthOrbit.rotation.y += 0.01;
    moonOrbit.rotation.y += 0.05;

    mercuryOrbit.rotation.y += 0.02;
    venusOrbit.rotation.y += 0.015;
    marsOrbit.rotation.y += 0.008;
    jupiterOrbit.rotation.y += 0.004;
    saturnOrbit.rotation.y += 0.003;
    uranusOrbit.rotation.y += 0.002;
    neptuneOrbit.rotation.y += 0.0015;
    plutoOrbit.rotation.y += 0.001;

}
}
animate();
document.getElementById("btnMercurio").onclick = () => {viajarAlPlaneta(mercury, 1.2);mostrarInformacion(planetInfo.mercurio);}
document.getElementById("btnVenus").onclick = () => {viajarAlPlaneta(venus, 2);mostrarInformacion(planetInfo.venus);}
document.getElementById("btnTierra").onclick = () => {viajarAlPlaneta(earth, 2);mostrarInformacion(planetInfo.tierra);}
document.getElementById("btnMarte").onclick = () => {viajarAlPlaneta(mars, 2);mostrarInformacion(planetInfo.marte);}
document.getElementById("btnJupiter").onclick = () => {viajarAlPlaneta(jupiter, 4);mostrarInformacion(planetInfo.jupiter);}
document.getElementById("btnSaturno").onclick = () => {viajarAlPlaneta(saturn, 4);mostrarInformacion(planetInfo.saturno);}
document.getElementById("btnUrano").onclick = () => {viajarAlPlaneta(uranus, 3);mostrarInformacion(planetInfo.urano);}
document.getElementById("btnNeptuno").onclick = () => {viajarAlPlaneta(neptune, 3);mostrarInformacion(planetInfo.neptuno);}
document.getElementById("btnPluton").onclick = () => {viajarAlPlaneta(pluto, 1);mostrarInformacion(planetInfo.pluton);}
document.getElementById("btnInicio").onclick = () => {
    exploringPlanet = false;
    simulationRunning = true;
    cameraTargetPosition.set(0, 8, 35);
    controlsTargetPosition.set(0, 0, 0);
    isMovingCamera = true;
    document.getElementById("infoPanel")
            .classList.remove("visible");
};