import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Code2,
  PlayCircle,
  Sparkles,
  Zap,
} from "lucide-react";

export default function CanvasPage() {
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

      <section className="rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-transparent p-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-cyan-300">
          <Sparkles size={18} />
          Guía completa
        </div>

        <h1 className="mt-6 text-5xl font-black text-white">
          Canvas API
        </h1>

        <p className="mt-6 max-w-4xl text-lg leading-8 text-zinc-400">
          Canvas API es una tecnología integrada en HTML5 que permite dibujar
          gráficos utilizando JavaScript. Gracias a ella es posible crear
          animaciones, videojuegos, simulaciones, efectos visuales y sistemas
          interactivos que funcionan directamente dentro del navegador sin
          instalar complementos adicionales.
        </p>
      </section>

      {/* Índice */}

<section className="mt-12 rounded-2xl border border-white/10 bg-zinc-900 p-8">
  <h2 className="mb-5 flex items-center gap-2 text-2xl font-bold">
    <BookOpen size={22} className="text-cyan-400" />
    Índice
  </h2>

  <ul className="grid gap-3 md:grid-cols-2">
 <li>
    <a
      href="#que-es"
      className="
inline-block
underline
underline-offset-4
decoration-cyan-400
hover:text-cyan-400
transition
"
    >
      ¿Qué es Canvas?
    </a>
  </li>

    <li>
      <a href="#primer-canvas" 
            className="
inline-block
underline
underline-offset-4
decoration-cyan-400
hover:text-cyan-400
transition
">
        Crear el primer Canvas
      </a>
    </li>

    <li>
      <a href="#contexto" className="
inline-block
underline
underline-offset-4
decoration-cyan-400
hover:text-cyan-400
transition
">
        Obtener el contexto
      </a>
    </li>

    <li>
      <a href="#figuras" className="
inline-block
underline
underline-offset-4
decoration-cyan-400
hover:text-cyan-400
transition
">
        Dibujar figuras
      </a>
    </li>

    <li>
      <a href="#animaciones" className="
inline-block
underline
underline-offset-4
decoration-cyan-400
hover:text-cyan-400
transition
">
        Crear animaciones
      </a>
    </li>

    <li>
      <a href="#ventajas" className="
inline-block
underline
underline-offset-4
decoration-cyan-400
hover:text-cyan-400
transition
">
        Ventajas
      </a>
    </li>

    <li>
      <a href="#aplicaciones" className="
inline-block
underline
underline-offset-4
decoration-cyan-400
hover:text-cyan-400
transition
">
        Aplicaciones
      </a>
    </li>

    <li>
      <a href="#conclusion" className="
inline-block
underline
underline-offset-4
decoration-cyan-400
hover:text-cyan-400
transition
">
        Conclusión
      </a>
    </li>

  </ul>
</section>

      {/* ¿Qué es? */}

      <section id="que-es" className="mt-16">
        <h2 className="text-3xl font-bold text-white">
          ¿Qué es Canvas?
        </h2>

        <p className="mt-6 leading-8 text-zinc-400">
El objeto Canvas funciona como una superficie gráfica integrada en documentos web, permitiendo representar diversos tipos de diagramas a través del lenguaje JavaScript. En contraste con componentes HTML convencionales, cada detalle visible sobre el canvas requiere ser trazado paso a paso mediante comandos escritos directamente en el código.
        </p>

        <p className="mt-5 leading-8 text-zinc-400">
          Esto da control completo. Usted maneja cada punto en la pantalla. Puede hacer figuras sencillas. También puede hacer programas gráficos complicados.
        </p>
      </section>

      {/* Código HTML */}

      <section id="primer-canvas" className="mt-16">
        <h2 className="flex items-center gap-2 text-3xl font-bold">
          <Code2 className="text-cyan-400" />
          Crear el primer Canvas
        </h2>

        <p className="mt-5 text-zinc-400">
          El primer paso consiste en agregar el elemento canvas dentro del
          documento HTML.
        </p>

        <pre className="mt-6 overflow-auto rounded-2xl bg-black p-6 text-sm text-cyan-300">
{`<canvas
    id="canvas"
    width="800"
    height="500">
</canvas>`}
        </pre>

        <p className="mt-6 leading-8 text-zinc-400">
          Este código crea un área de dibujo de 800 píxeles de ancho por
          500 píxeles de alto.
        </p>
      </section>

      {/* Contexto */}

      <section id="contexto" className="mt-16">
        <h2 className="text-3xl font-bold">
          Obtener el contexto de dibujo
        </h2>

        <p className="mt-5 text-zinc-400">
          Una vez creado el canvas, JavaScript necesita acceder a él para
          comenzar a dibujar.
        </p>

        <pre className="mt-6 overflow-auto rounded-2xl bg-black p-6 text-sm text-cyan-300">
{`const canvas = document.getElementById("canvas");

const ctx = canvas.getContext("2d");`}
        </pre>

        <p className="mt-6 text-zinc-400 leading-8">
          El objeto <strong>ctx</strong> será el encargado de ejecutar todas
          las operaciones gráficas.
        </p>
      </section>

      {/* Rectángulos */}

      <section id="figuras" className="mt-16">
        <h2 className="text-3xl font-bold">
          Dibujar figuras
        </h2>

        <p className="mt-5 text-zinc-400">
          Canvas incluye funciones para dibujar rectángulos, líneas,
          círculos, texto e imágenes.
        </p>

        <pre className="mt-6 overflow-auto rounded-2xl bg-black p-6 text-sm text-cyan-300">
{`ctx.fillStyle = "#06b6d4";

ctx.fillRect(50,50,200,100);`}
        </pre>

        <p className="mt-6 text-zinc-400 leading-8">
          Primero se establece el color mediante <strong>fillStyle</strong> y
          posteriormente se dibuja el rectángulo con
          <strong> fillRect()</strong>.
        </p>
      </section>

      {/* Animaciones */}

      <section id="animaciones" className="mt-16">
        <h2 className="flex items-center gap-2 text-3xl font-bold">
          <PlayCircle className="text-cyan-400" />
          Crear animaciones
        </h2>

        <p className="mt-6 leading-8 text-zinc-400">
          Canvas destaca por su capacidad para generar animaciones fluidas.
          Generalmente se utiliza la función
          <strong> requestAnimationFrame()</strong>, que sincroniza el dibujo
          con la frecuencia de actualización del monitor.
        </p>

        <pre className="mt-6 overflow-auto rounded-2xl bg-black p-6 text-sm text-cyan-300">
{`function animate(){

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    // Dibujar nuevamente

    requestAnimationFrame(animate);

}

animate();`}
        </pre>
      </section>

      {/* Tarjetas */}

        <section id="ventajas" className="mt-20 grid gap-6 md:grid-cols-3">

        <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">

          <Zap className="mb-4 text-cyan-400" />

          <h3 className="text-xl font-bold">
            Alto rendimiento
          </h3>

          <p className="mt-4 leading-7 text-zinc-400">
            Canvas dibuja directamente sobre el navegador ofreciendo un
            excelente rendimiento para animaciones y gráficos en tiempo real.
          </p>

        </div>

        <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">

          <Code2 className="mb-4 text-cyan-400" />

          <h3 className="text-xl font-bold">
            Fácil integración
          </h3>

          <p className="mt-4 leading-7 text-zinc-400">
            Funciona junto con HTML, CSS y JavaScript, permitiendo desarrollar
            proyectos interactivos sin instalar bibliotecas externas.
          </p>

        </div>

        <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">

          <Sparkles className="mb-4 text-cyan-400" />

          <h3 className="text-xl font-bold">
            Muy versátil
          </h3>

          <p className="mt-4 leading-7 text-zinc-400">
            Es utilizado para videojuegos, simulaciones físicas, partículas,
            efectos visuales, dashboards y herramientas gráficas.
          </p>

        </div>

      </section>

      {/* Aplicaciones */}

      <section id="aplicaciones" className="mt-20">

        <h2 className="text-3xl font-bold">
          ¿Dónde se utiliza Canvas?
        </h2>

        <div className="mt-8 grid gap-4 md:grid-cols-2">

          <div className="rounded-xl border border-white/10 bg-zinc-900 p-5">
            Videojuegos 2D
          </div>

          <div className="rounded-xl border border-white/10 bg-zinc-900 p-5">
            Sistemas de partículas
          </div>

          <div className="rounded-xl border border-white/10 bg-zinc-900 p-5">
            Fondos animados
          </div>

          <div className="rounded-xl border border-white/10 bg-zinc-900 p-5">
            Simulaciones físicas
          </div>

          <div className="rounded-xl border border-white/10 bg-zinc-900 p-5">
            Visualización de datos
          </div>

          <div className="rounded-xl border border-white/10 bg-zinc-900 p-5">
            Interfaces interactivas
          </div>

        </div>

      </section>

      {/* Conclusión */}

      <section
  id="conclusion"
  className="mt-20 mb-20 rounded-3xl border border-cyan-500/20 bg-cyan-500/10 p-10"
>

        <h2 className="text-3xl font-bold">
          Conclusión
        </h2>

        <p className="mt-6 leading-8 text-zinc-300">
La API de Canvas constituye entre las bases técnicas esenciales dentro del ecosistema actual de creación para la red mundial. Mediante sus capacidades operativas y grado de adaptabilidad, posibilita edificar entornos gráficas cambiantes que operan sobre cualquier entorno de navegación que soporte estándares HTML5. Lograr competencia sobre Canvas representa una base muy útil para iniciarse en campos tales como secuencias animadas, juegos digitales y representaciones visuales con capacidad de respuesta al usuario.
        </p>

      </section>

    </main>
  );
}