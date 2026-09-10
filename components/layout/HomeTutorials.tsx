import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, BookOpen } from "lucide-react";

interface Tutorial {
  id: number;
  slug: string;
  title: string;
  description: string;
  thumbnail: string | null;
}

interface Props {
  tutorials: Tutorial[];
}

export default function HomeTutorials({ tutorials }: Props) {
  return (
    <section
      id="tutoriales"
      className="mx-auto max-w-7xl px-6 pb-16"
    >
      <div className="mb-8">
        <div className="flex items-center gap-2 text-cyan-400">
          <BookOpen size={20} />

          <span className="text-sm font-medium">
            Aprendizaje
          </span>
        </div>

        <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
          Tutoriales
        </h2>

        <p className="mt-3 max-w-2xl text-zinc-400">
          Aprende desarrollo web mediante tutoriales y ejemplos
          prácticos.
        </p>
      </div>

      {tutorials.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
          <p className="text-zinc-400">
            Próximamente habrá nuevos tutoriales.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {tutorials.map((tutorial) => (
            <article
              key={tutorial.id}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400/50"
            >
              <div className="relative aspect-video overflow-hidden bg-zinc-900">
                <Image
                  src={
                    tutorial.thumbnail ||
                    "/thumbnails/placeholder.png"
                  }
                  alt={tutorial.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-5">
                <div className="flex items-center gap-2 text-sm font-medium text-cyan-400">
                  <BookOpen size={16} />
                  Tutorial
                </div>

                <h3 className="mt-3 text-xl font-semibold text-white">
                  {tutorial.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {tutorial.description}
                </p>

                <Link
                  href={`/tutoriales/${tutorial.slug}`}
                  className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-4 py-3 font-medium text-black transition hover:bg-cyan-300"
                >
                  Leer tutorial
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}