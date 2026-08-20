"use client";

import { useState } from "react";

import Hero from "@/components/layout/Hero";
import StatsCards from "@/components/layout/StatsCards";
import FilterBar from "@/components/animations/FilterBar";
import SearchBar from "@/components/animations/SearchBar";
import AnimationGrid from "@/components/animations/AnimationGrid";

import { animations } from "@/data/animations";

type Filter = "all" | "Canvas" | "Three.js";

export default function Home() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState<Filter>("all");

  const filteredAnimations = animations.filter((animation) => {
    const query = search.toLowerCase().trim();

    const matchesSearch =
      !query ||
      animation.title.toLowerCase().includes(query) ||
      animation.description.toLowerCase().includes(query) ||
      animation.technology.toLowerCase().includes(query) ||
      animation.tags.some((tag) =>
        tag.toLowerCase().includes(query)
      );

    const matchesFilter =
      activeFilter === "all" ||
      animation.technology === activeFilter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <Hero />

      <StatsCards />

      <SearchBar
        value={search}
        onChange={setSearch}
      />

      <FilterBar
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
      />

      <section id="proyectos">
        <AnimationGrid animations={filteredAnimations} />

        {filteredAnimations.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-lg text-zinc-400">
              No se encontraron animaciones.
            </p>

            <p className="mt-2 text-sm text-zinc-600">
              Intenta con otro nombre, tecnología o etiqueta.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}