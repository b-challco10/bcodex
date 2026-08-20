import { notFound } from "next/navigation";
import { animations } from "@/data/animations";
import AnimationViewer from "@/components/animation/AnimationViewer";
import Badge from "@/components/common/Badge";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ActionBar from "@/components/animation/ActionBar";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function AnimationPage({ params }: Props) {
  const { slug } = await params;

  const animation = animations.find((a) => a.slug === slug);

  if (!animation) {
    return notFound();
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Volver */}
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white sm:mb-8"
      >
        <ArrowLeft size={18} />
        Volver
      </Link>

      {/* Información */}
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

      {/* Animación */}
      <div className="mt-8 sm:mt-10">
        <AnimationViewer src={animation.path} />
      </div>

      {/* Acciones */}
      <ActionBar animation={animation} />
    </main>
  );
}