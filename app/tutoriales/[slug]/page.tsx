import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";

import { prisma } from "@/lib/prisma";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export const dynamic = "force-dynamic";

export default async function TutorialPage({ params }: Props) {
  const { slug } = await params;

  const tutorial = await prisma.tutorial.findUnique({
    where: {
      slug,
    },
  });

  if (!tutorial || !tutorial.published) {
    return notFound();
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <Link
        href="/#tutoriales"
        className="mb-6 inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white sm:mb-8"
      >
        <ArrowLeft size={18} />
        Volver a tutoriales
      </Link>

      <article>
        <div className="flex items-center gap-2 text-sm font-medium text-cyan-400">
          <BookOpen size={18} />
          Tutorial
        </div>

        <h1 className="mt-3 text-3xl font-bold text-white sm:text-5xl">
          {tutorial.title}
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          {tutorial.description}
        </p>

        {tutorial.thumbnail && (
          <div className="mt-8 overflow-hidden rounded-2xl border border-white/10">
            <img
              src={tutorial.thumbnail}
              alt={tutorial.title}
              className="aspect-video w-full object-cover"
            />
          </div>
        )}

        <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <div className="whitespace-pre-wrap text-sm leading-7 text-zinc-300 sm:text-base">
            {tutorial.content}
          </div>
        </div>
      </article>
    </main>
  );
}
