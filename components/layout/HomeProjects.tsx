"use client";

import { useState } from "react";

import Hero from "@/components/layout/Hero";
import StatsCards from "@/components/layout/StatsCards";
import FilterBar from "@/components/animations/FilterBar";
import SearchBar from "@/components/animations/SearchBar";
import AnimationGrid from "@/components/animations/AnimationGrid";

import { Animation } from "@/types/animation";

interface Props {
  projects: Animation[];
}

type Filter = "all" | "Canvas" | "Three.js";

export default function HomeProjects({ projects }: Props) {
  const [search, setSearch] = useState("");

  const [activeFilter, setActiveFilter] =
    useState<Filter>("all");

  const filteredProjects = projects.filter((project) => {
    const query = search.toLowerCase().trim();

    const matchesSearch =
      !query ||
      project.title.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query) ||
      project.technology.toLowerCase().includes(query) ||
      project.tags.some((tag) =>
        tag.toLowerCase().includes(query),
      );

    const matchesFilter =
      activeFilter === "all" ||
      project.technology === activeFilter;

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
        <AnimationGrid
          animations={filteredProjects}
        />

        {filteredProjects.length === 0 && (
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