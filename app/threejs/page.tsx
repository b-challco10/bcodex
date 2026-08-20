import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Code2,
  PlayCircle,
  Sparkles,
  Zap,
  Cpu,
  Globe,
  Layers,
  Box,
  Lightbulb,
  Move3D,
  Database,
} from "lucide-react";

export default function ThreeJsPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      {/* Volver */}
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-2 text-zinc-400 transition hover:text-white"
      >
        <ArrowLeft size={18} />
        Volver al inicio
      </Link>

      {/* Hero */}
      <section className="rounded-3xl border border-purple-500/20 bg-gradient-to-br from-purple-500/10 to-transparent p-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-400/10 px-4 py-2 text-purple-300">
          <Sparkles size={18} />
          Guía completa
        </div>

        <h1 className="mt-6 text-5xl font-black text-white">
          Three.js
        </h1>

        <p className="mt-6 max-w-4xl text-lg leading-8 text-zinc-400">
          Three.js es una biblioteca de JavaScript que permite crear gráficos
          y experiencias 3D interactivas utilizando WebGL directamente desde
          el navegador. Con ella es posible desarrollar aplicaciones
          tridimensionales complejas, juegos, simulaciones y visualizaciones
          sin necesidad de instalar complementos adicionales.
        </p>
      </section>

      {/* Índice */}
      <section className="mt-12 rounded-2xl border border-white/10 bg-zinc-900 p-8">
        <h2 className="mb-5 flex items-center gap-2 text-2xl font-bold">
          <BookOpen size={22} className="text-purple-400" />
          Índice
        </h2>

        <ul className="grid gap-3 md:grid-cols-2">
          <li>
            <a
              href="#que-es"
              className="inline-block underline underline-offset-4 decoration-purple-400 hover:text-purple-400 transition"
            >
              ¿Qué es Three.js?
            </a>
          </li>
          <li>
            <a
              href="#por-que"
              className="inline-block underline underline-offset-4 decoration-purple-400 hover:text-purple-400 transition"
            >
              ¿Por qué utilizar Three.js?
            </a>
          </li>
          <li>
            <a
              href="#instalacion"
              className="inline-block underline underline-offset-4 decoration-purple-400 hover:text-purple-400 transition"
            >
              Instalación
            </a>
          </li>
          <li>
            <a
              href="#escena"
              className="inline-block underline underline-offset-4 decoration-purple-400 hover:text-purple-400 transition"
            >
              Crear la primera escena
            </a>
          </li>
          <li>
            <a
              href="#camara"
              className="inline-block underline underline-offset-4 decoration-purple-400 hover:text-purple-400 transition"
            >
              Cámara
            </a>
          </li>
          <li>
            <a
              href="#renderizador"
              className="inline-block underline underline-offset-4 decoration-purple-400 hover:text-purple-400 transition"
            >
              Renderizador
            </a>
          </li>
          <li>
            <a
              href="#objetos"
              className="inline-block underline underline-offset-4 decoration-purple-400 hover:text-purple-400 transition"
            >
              Objetos y geometrías
            </a>
          </li>
          <li>
            <a
              href="#iluminacion"
              className="inline-block underline underline-offset-4 decoration-purple-400 hover:text-purple-400 transition"
            >
              Iluminación
            </a>
          </li>
          <li>
            <a
              href="#animaciones"
              className="inline-block underline underline-offset-4 decoration-purple-400 hover:text-purple-400 transition"
            >
              Animaciones
            </a>
          </li>
          <li>
            <a
              href="#modelos"
              className="inline-block underline underline-offset-4 decoration-purple-400 hover:text-purple-400 transition"
            >
              Cargar modelos 3D
            </a>
          </li>
          <li>
            <a
              href="#aplicaciones"
              className="inline-block underline underline-offset-4 decoration-purple-400 hover:text-purple-400 transition"
            >
              Aplicaciones
            </a>
          </li>
          <li>
            <a
              href="#ventajas"
              className="inline-block underline underline-offset-4 decoration-purple-400 hover:text-purple-400 transition"
            >
              Ventajas
            </a>
          </li>
          <li>
            <a
              href="#conclusion"
              className="inline-block underline underline-offset-4 decoration-purple-400 hover:text-purple-400 transition"
            >
              Conclusión
            </a>
          </li>
        </ul>
      </section>

      {/* ¿Qué es? */}
      <section id="que-es" className="mt-16">
        <h2 className="text-3xl font-bold text-white">
          ¿Qué es Three.js?
        </h2>

        <p className="mt-6 leading-8 text-zinc-400">
          Three.js es una biblioteca de JavaScript de alto nivel que abstrae
          la complejidad de WebGL, proporcionando una API sencilla e intuitiva
          para crear gráficos 3D en el navegador. Fue creada para facilitar el
          desarrollo de experiencias tridimensionales, permitiendo a los
          desarrolladores centrarse en la creatividad en lugar de los detalles
          técnicos de bajo nivel.
        </p>

        <p className="mt-5 leading-8 text-zinc-400">
          Con Three.js, usted puede construir escenas 3D completas con luces,
          sombras, texturas, animaciones y efectos visuales. Es la herramienta
          ideal para dar vida a sus ideas en un espacio tridimensional.
        </p>
      </section>

      {/* ¿Por qué? */}
      <section id="por-que" className="mt-16">
        <h2 className="flex items-center gap-2 text-3xl font-bold">
          <Cpu className="text-purple-400" />
          ¿Por qué utilizar Three.js?
        </h2>

        <p className="mt-6 leading-8 text-zinc-400">
          Escribir WebGL directamente implica trabajar con shaders, buffers,
          matrices y geometrías a un nivel muy bajo. Three.js simplifica todo
          este proceso mediante una API más intuitiva y orientada a objetos,
          reduciendo drásticamente el tiempo de desarrollo y la complejidad.
        </p>

        <p className="mt-5 leading-8 text-zinc-400">
          Además, Three.js ofrece una amplia variedad de funcionalidades
          listas para usar: geometrías predefinidas, materiales avanzados,
          sistemas de partículas, post-procesamiento, carga de modelos y
          compatibilidad con realidad virtual y aumentada.
        </p>
      </section>

      {/* Instalación */}
      <section id="instalacion" className="mt-16">
        <h2 className="flex items-center gap-2 text-3xl font-bold">
          <Code2 className="text-purple-400" />
          Instalación
        </h2>

        <p className="mt-5 text-zinc-400">
          Para comenzar a utilizar Three.js, puede instalarlo mediante npm
          o incluirlo directamente desde un CDN.
        </p>

        <pre className="mt-6 overflow-auto rounded-2xl bg-black p-6 text-sm text-purple-300">
{`<script type="module">
  import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js";
</script>`}
        </pre>

        <p className="mt-6 text-zinc-400 leading-8">
          También puede instalarlo con npm para proyectos más grandes.
        </p>

        <pre className="mt-4 overflow-auto rounded-2xl bg-black p-6 text-sm text-purple-300">
{`npm install three`}
        </pre>
      </section>

      {/* Escena */}
      <section id="escena" className="mt-16">
        <h2 className="flex items-center gap-2 text-3xl font-bold">
          <Layers className="text-purple-400" />
          Crear la primera escena
        </h2>

        <p className="mt-5 text-zinc-400">
          La escena es el contenedor principal donde se colocan todos los
          objetos, luces y cámaras. Es el mundo 3D que vamos a visualizar.
        </p>

        <pre className="mt-6 overflow-auto rounded-2xl bg-black p-6 text-sm text-purple-300">
{`const scene = new THREE.Scene();`}
        </pre>

        <p className="mt-6 text-zinc-400 leading-8">
          Una vez creada la escena, podemos añadirle objetos, luces y
          configurar la cámara para definir desde dónde se observará.
        </p>
      </section>

      {/* Cámara */}
      <section id="camara" className="mt-16">
        <h2 className="flex items-center gap-2 text-3xl font-bold">
          <Move3D className="text-purple-400" />
          Cámara
        </h2>

        <p className="mt-5 text-zinc-400">
          La cámara define el punto de vista desde el cual se observa la escena.
          Three.js ofrece varios tipos, siendo la más común la cámara
          perspectiva.
        </p>

        <pre className="mt-6 overflow-auto rounded-2xl bg-black p-6 text-sm text-purple-300">
{`const camera = new THREE.PerspectiveCamera(
  75,                    // Campo de visión (FOV)
  window.innerWidth / window.innerHeight, // Relación de aspecto
  0.1,                   // Plano cercano
  1000                   // Plano lejano
);`}
        </pre>

        <p className="mt-6 text-zinc-400 leading-8">
          El <strong>campo de visión</strong> controla el ángulo de la cámara,
          el <strong>aspecto</strong> mantiene la proporción de la pantalla,
          y los planos <strong>cercano</strong> y <strong>lejano</strong>
          definen el rango de profundidad que será renderizado.
        </p>
      </section>

      {/* Renderizador */}
      <section id="renderizador" className="mt-16">
        <h2 className="flex items-center gap-2 text-3xl font-bold">
          <Box className="text-purple-400" />
          Renderizador
        </h2>

        <p className="mt-5 text-zinc-400">
          El renderizador convierte la escena 3D en píxeles visibles en el
          navegador. Three.js utiliza WebGL para este propósito.
        </p>

        <pre className="mt-6 overflow-auto rounded-2xl bg-black p-6 text-sm text-purple-300">
{`const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);`}
        </pre>

        <p className="mt-6 text-zinc-400 leading-8">
          El método <strong>setSize()</strong> ajusta el tamaño del lienzo,
          mientras que <strong>domElement</strong> es el canvas HTML donde
          se dibujará la escena.
        </p>
      </section>

      {/* Objetos */}
      <section id="objetos" className="mt-16">
        <h2 className="flex items-center gap-2 text-3xl font-bold">
          <Box className="text-purple-400" />
          Objetos y geometrías
        </h2>

        <p className="mt-5 text-zinc-400">
          Los objetos 3D se componen de una geometría (la forma) y un material
          (la apariencia). La combinación de ambos crea una malla.
        </p>

        <pre className="mt-6 overflow-auto rounded-2xl bg-black p-6 text-sm text-purple-300">
{`const geometry = new THREE.BoxGeometry();
const material = new THREE.MeshStandardMaterial({
  color: 0x00ffff
});
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);`}
        </pre>

        <p className="mt-6 text-zinc-400 leading-8">
          La <strong>geometría</strong> define los vértices y caras del objeto,
          el <strong>material</strong> determina cómo se ve (color, textura,
          brillo), y el <strong>mesh</strong> combina ambos para crear el
          objeto que se añade a la escena.
        </p>
      </section>

      {/* Iluminación */}
      <section id="iluminacion" className="mt-16">
        <h2 className="flex items-center gap-2 text-3xl font-bold">
          <Lightbulb className="text-purple-400" />
          Iluminación
        </h2>

        <p className="mt-5 text-zinc-400">
          La iluminación es fundamental para dar profundidad y realismo a los
          objetos 3D. Three.js ofrece varios tipos de luces.
        </p>

        <pre className="mt-6 overflow-auto rounded-2xl bg-black p-6 text-sm text-purple-300">
{`const light = new THREE.DirectionalLight(0xffffff, 3);
scene.add(light);

// También puedes agregar luz ambiente
const ambientLight = new THREE.AmbientLight(0x404040);
scene.add(ambientLight);`}
        </pre>

        <p className="mt-6 text-zinc-400 leading-8">
          La <strong>luz direccional</strong> simula la luz del sol, mientras
          que la <strong>luz ambiente</strong> proporciona iluminación base
          sin dirección específica. También existen luces puntuales,
          focos y luces de área.
        </p>
      </section>

      {/* Animaciones */}
      <section id="animaciones" className="mt-16">
        <h2 className="flex items-center gap-2 text-3xl font-bold">
          <PlayCircle className="text-purple-400" />
          Animaciones
        </h2>

        <p className="mt-6 leading-8 text-zinc-400">
          Las animaciones en Three.js se crean mediante un bucle de
          renderizado continuo, utilizando la función
          <strong> requestAnimationFrame()</strong> para lograr movimientos
          fluidos y sincronizados con la pantalla.
        </p>

        <pre className="mt-6 overflow-auto rounded-2xl bg-black p-6 text-sm text-purple-300">
{`function animate() {
  requestAnimationFrame(animate);

  // Rotar el cubo
  cube.rotation.x += 0.01;
  cube.rotation.y += 0.01;

  renderer.render(scene, camera);
}

animate();`}
        </pre>

        <p className="mt-6 text-zinc-400 leading-8">
          Este ciclo se repite continuamente, actualizando la posición,
          rotación o escala de los objetos antes de renderizar cada fotograma,
          creando así animaciones fluidas y en tiempo real.
        </p>
      </section>

      {/* Modelos */}
      <section id="modelos" className="mt-16">
        <h2 className="flex items-center gap-2 text-3xl font-bold">
          <Database className="text-purple-400" />
          Cargar modelos 3D
        </h2>

        <p className="mt-5 text-zinc-400">
          Three.js permite cargar modelos 3D creados en software externo
          como Blender, Maya o 3ds Max, utilizando el GLTFLoader.
        </p>

        <pre className="mt-6 overflow-auto rounded-2xl bg-black p-6 text-sm text-purple-300">
{`import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

const loader = new GLTFLoader();
loader.load(
  "modelo.glb",
  (gltf) => {
    scene.add(gltf.scene);
  },
  (xhr) => {
    console.log((xhr.loaded / xhr.total) * 100 + "% cargado");
  },
  (error) => {
    console.error("Error al cargar el modelo:", error);
  }
);`}
        </pre>

        <p className="mt-6 text-zinc-400 leading-8">
          El formato <strong>GLTF</strong> es el estándar para modelos 3D en
          la web. Three.js carga estos modelos y los añade a la escena para
          su visualización e interacción.
        </p>
      </section>

      {/* Ventajas */}
      <section id="ventajas" className="mt-20 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
          <Zap className="mb-4 text-purple-400" />
          <h3 className="text-xl font-bold">
            Alto rendimiento
          </h3>
          <p className="mt-4 leading-7 text-zinc-400">
            Three.js aprovecha al máximo WebGL, ofreciendo un rendimiento
            excepcional para gráficos 3D complejos y animaciones en tiempo real.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
          <Globe className="mb-4 text-purple-400" />
          <h3 className="text-xl font-bold">
            Compatibilidad web
          </h3>
          <p className="mt-4 leading-7 text-zinc-400">
            Funciona en todos los navegadores modernos sin necesidad de
            complementos adicionales, garantizando una amplia accesibilidad.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
          <Layers className="mb-4 text-purple-400" />
          <h3 className="text-xl font-bold">
            Gran ecosistema
          </h3>
          <p className="mt-4 leading-7 text-zinc-400">
            Dispone de una amplia comunidad, numerosos ejemplos, herramientas
            complementarias y extensiones que facilitan su uso y aprendizaje.
          </p>
        </div>
      </section>

      {/* Aplicaciones */}
      <section id="aplicaciones" className="mt-20">
        <h2 className="text-3xl font-bold">
          ¿Dónde se utiliza Three.js?
        </h2>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-zinc-900 p-5">
            Simuladores
          </div>
          <div className="rounded-xl border border-white/10 bg-zinc-900 p-5">
            Arquitectura
          </div>
          <div className="rounded-xl border border-white/10 bg-zinc-900 p-5">
            Videojuegos
          </div>
          <div className="rounded-xl border border-white/10 bg-zinc-900 p-5">
            Ingeniería
          </div>
          <div className="rounded-xl border border-white/10 bg-zinc-900 p-5">
            Medicina
          </div>
          <div className="rounded-xl border border-white/10 bg-zinc-900 p-5">
            Educación
          </div>
          <div className="rounded-xl border border-white/10 bg-zinc-900 p-5">
            Comercio electrónico (visor 3D de productos)
          </div>
          <div className="rounded-xl border border-white/10 bg-zinc-900 p-5">
            Realidad virtual
          </div>
        </div>
      </section>

      {/* Conclusión */}
      <section
        id="conclusion"
        className="mt-20 mb-20 rounded-3xl border border-purple-500/20 bg-purple-500/10 p-10"
      >
        <h2 className="text-3xl font-bold">
          Conclusión
        </h2>

        <p className="mt-6 leading-8 text-zinc-300">
          Three.js se ha consolidado como uno de los estándares más importantes
          para el desarrollo de gráficos tridimensionales en la web. Su
          capacidad para abstraer la complejidad de WebGL, combinada con una
          API intuitiva y una amplia gama de funcionalidades, lo convierte en
          la herramienta ideal tanto para principiantes como para
          desarrolladores experimentados.
        </p>

        <p className="mt-4 leading-8 text-zinc-300">
          Desde la creación de experiencias inmersivas hasta la visualización
          de datos complejos, Three.js ofrece las herramientas necesarias para
          dar vida a ideas en un espacio tridimensional sin necesidad de
          programar directamente en WebGL. Su ecosistema vibrante y su
          constante evolución aseguran que seguirá siendo una referencia en
          el mundo del desarrollo 3D en la web.
        </p>

        <p className="mt-4 leading-8 text-zinc-300">
          Dominar Three.js abre las puertas a un universo de posibilidades
          creativas y profesionales, permitiendo construir aplicaciones
          visualmente impactantes que funcionan en cualquier dispositivo
          moderno con navegador.
        </p>
      </section>
    </main>
  );
}