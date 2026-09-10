import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { prisma } from "@/lib/prisma";
import { animations } from "@/data/animations";

import AnimationViewer from "@/components/animation/AnimationViewer";
import Badge from "@/components/common/Badge";
import ActionBar from "@/components/animation/ActionBar";

import { Animation } from "@/types/animation";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export const dynamic = "force-dynamic";

export default async function AnimationPage({ params }: Props) {
  const { slug } = await params;

  /*
   * Primero buscamos proyectos creados
   * desde el panel de administración.
   */
  const databaseProject = await prisma.project.findUnique({
    where: {
      slug,
    },
  });

  let animation: Animation | undefined;

  /*
   * PROYECTO CREADO DESDE ADMIN
   */
  if (databaseProject) {
    animation = {
      id: 100000 + databaseProject.id,

      slug: databaseProject.slug,

      title: databaseProject.title,

      description: databaseProject.description,

      technology:
        databaseProject.technology === "Three.js" ? "Three.js" : "Canvas",

      thumbnail: databaseProject.thumbnail || "/thumbnails/placeholder.png",

      tags: databaseProject.tags,

      path: "",

      publicUrl: databaseProject.publicUrl || "",

      source: {
        html: databaseProject.html || "",
        css: databaseProject.css || "",
        js: databaseProject.js || "",
      },
    };
  } else {
    /*
     * PROYECTO ANTIGUO CREADO POR CÓDIGO
     */
    animation = animations.find((item) => item.slug === slug);
  }

  if (!animation) {
    return notFound();
  }

  const isDatabaseProject = databaseProject !== null;

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white sm:mb-8"
      >
        <ArrowLeft size={18} />
        Volver
      </Link>

      <div>
        <h1 className="text-3xl font-bold text-white sm:text-4xl">
          {animation.title}
        </h1>

        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400 sm:text-base">
          {animation.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {animation.tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
      </div>

      <div className="mt-8 sm:mt-10">
        {isDatabaseProject ? (
          <AnimationViewer
            html={animation.source.html}
            css={animation.source.css}
            js={animation.source.js}
          />
        ) : (
          <AnimationViewer src={animation.path} />
        )}
      </div>

      <ActionBar animation={animation} />
    </main>
  );
}
