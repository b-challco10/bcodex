import Link from "next/link";
import { Code2, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="mb-16">
      <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300">
        <Sparkles size={16} />
        Portafolio de Desarrollo Web
      </div>

      <h1 className="mt-6 max-w-5xl text-5xl font-extrabold leading-tight md:text-7xl">
        Animaciones Web
        <br />
        Interactivas 2D y 3D
      </h1>

      <p className="mt-6 max-w-2xl text-lg text-zinc-400">
        Explora proyectos desarrollados con{" "}
        <span className="font-medium text-white">Canvas API</span> para
        gráficos 2D y{" "}
        <span className="font-medium text-white">Three.js</span> para
        experiencias 3D interactivas.
      </p>

      <div className="mt-10 flex flex-wrap gap-4">
        {/* Explorar proyectos */}
        <Link
          href="#proyectos"
          className="flex items-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-black transition hover:scale-105"
        >
          <Code2 size={18} />
          Explorar proyectos
        </Link>

        {/* GitHub */}
        <a
          href="https://github.com/b-challco10"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-xl border border-zinc-700 px-6 py-3 transition hover:border-cyan-400 hover:text-cyan-400"
        >
          GitHub
        </a>
      </div>
    </section>
  );
}