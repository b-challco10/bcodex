import { prisma } from "@/lib/prisma";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, BookOpen } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function TutorialesPage() {
  const tutorials = await prisma.tutorial.findMany({
    where: {
      published: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
      >
        ← Volver
      </Link>

      <div className="mb-10">
        <div className="flex items-center gap-2 text-cyan-400">
          <BookOpen size={20} />

          <span className="text-sm font-medium">
            Aprendizaje
          </span>
        </div>

        <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">
          Tutoriales
        </h1>

        <p className="mt-4 max-w-2xl text-zinc-400">
          Aprende desarrollo web mediante tutoriales,
          ejemplos y proyectos prácticos.
        </p>
      </div>

      {tutorials.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-10 text-center">
          <BookOpen
            size={32}
            className="mx-auto text-zinc-600"
          />

          <p className="mt-4 text-zinc-400">
            Todavía no hay tutoriales publicados.
          </p>
        </div>
      ) : (
        <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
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

                <h2 className="mt-3 text-xl font-semibold text-white">
                  {tutorial.title}
                </h2>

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
        </section>
      )}
    </main>
  );
}