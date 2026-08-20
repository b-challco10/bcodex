"use client";

import { Search } from "lucide-react";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: Props) {
  return (
    <div className="relative mb-10 max-w-xl">
      <Search
        size={20}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
      />

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Buscar animación..."
        className="
          w-full
          rounded-xl
          border
          border-zinc-800
          bg-white/5
          py-3
          pl-12
          pr-4
          text-white
          outline-none
          backdrop-blur-xl
          placeholder:text-zinc-500
          focus:border-cyan-400
        "
      />
    </div>
  );
}