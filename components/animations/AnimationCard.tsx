import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Box, Palette } from "lucide-react";
import { Animation } from "@/types/animation";
import Badge from "@/components/common/Badge";

interface Props {
  animation: Animation;
}

export default function AnimationCard({ animation }: Props) {
  const isCanvas = animation.technology === "Canvas";

  return (
    <article className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400/50">
      <div className="relative aspect-video overflow-hidden bg-zinc-900">
        <Image src={animation.thumbnail} alt={animation.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <div className="p-5">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-medium text-cyan-400">
            {isCanvas ? <Palette size={16} /> : <Box size={16} />}
            {isCanvas ? "2D • Canvas API" : "3D • Three.js"}
          </div>
        </div>
        <h2 className="text-xl font-semibold text-white">{animation.title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">{animation.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {animation.tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
        <Link href={`/animaciones/${animation.slug}`} className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-4 py-3 font-medium text-black transition hover:bg-cyan-300">
          Ver proyecto
          <ArrowUpRight size={18} />
        </Link>
      </div>
    </article>
  );
}