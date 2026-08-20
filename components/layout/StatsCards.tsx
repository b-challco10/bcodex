import { Box, Layers3, Palette } from "lucide-react";
import { animations } from "@/data/animations";

const totalAnimations = animations.length;

const canvasAnimations = animations.filter(
  (animation) => animation.technology === "Canvas",
).length;

const threeAnimations = animations.filter(
  (animation) => animation.technology === "Three.js",
).length;

const stats = [
  {
    title: "Animaciones",
    value: totalAnimations.toString(),
    icon: Layers3,
  },
  {
    title: "Canvas API",
    value: canvasAnimations.toString(),
    icon: Palette,
  },
  {
    title: "Three.js",
    value: threeAnimations.toString(),
    icon: Box,
  },
];

export default function StatsCards() {
  return (
    <section
      className="
        mb-14
        grid
        grid-cols-1
        gap-4
        sm:grid-cols-3
      "
    >
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="
              rounded-2xl
              border
              border-zinc-800
              bg-white/5
              p-5
              backdrop-blur-xl
            "
          >
            <Icon size={24} className="mb-3 text-cyan-400" />

            <p className="text-3xl font-bold">{item.value}</p>

            <p className="mt-1 text-sm text-zinc-400">{item.title}</p>
          </div>
        );
      })}
    </section>
  );
}
