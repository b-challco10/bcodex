"use client";

import { Box, Layers3, Palette } from "lucide-react";

type Filter = "all" | "Canvas" | "Three.js";

interface Props {
  activeFilter: Filter;
  onFilterChange: (filter: Filter) => void;
}

export default function FilterBar({
  activeFilter,
  onFilterChange,
}: Props) {
  return (
    <section className="mb-10 flex flex-wrap gap-3">
      {/* Todos */}
      <button
        type="button"
        onClick={() => onFilterChange("all")}
        className={`
          flex items-center gap-2 rounded-full border px-5 py-2 text-sm
          font-medium transition
          ${
            activeFilter === "all"
              ? "border-cyan-400 bg-cyan-400/10 text-cyan-300"
              : "border-zinc-700 text-zinc-300 hover:border-cyan-400 hover:text-cyan-300"
          }
        `}
      >
        <Layers3 size={16} />
        Todos
      </button>

      {/* Canvas */}
      <button
        type="button"
        onClick={() => onFilterChange("Canvas")}
        className={`
          flex items-center gap-2 rounded-full border px-5 py-2 text-sm
          transition
          ${
            activeFilter === "Canvas"
              ? "border-cyan-400 bg-cyan-400/10 text-cyan-300"
              : "border-zinc-700 text-zinc-300 hover:border-cyan-400 hover:text-cyan-300"
          }
        `}
      >
        <Palette size={16} />
        2D • Canvas
      </button>

      {/* Three.js */}
      <button
        type="button"
        onClick={() => onFilterChange("Three.js")}
        className={`
          flex items-center gap-2 rounded-full border px-5 py-2 text-sm
          transition
          ${
            activeFilter === "Three.js"
              ? "border-cyan-400 bg-cyan-400/10 text-cyan-300"
              : "border-zinc-700 text-zinc-300 hover:border-cyan-400 hover:text-cyan-300"
          }
        `}
      >
        <Box size={16} />
        3D • Three.js
      </button>
    </section>
  );
}