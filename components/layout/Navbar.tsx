"use client";

import { useState } from "react";
import Link from "next/link";
import {
  House,
  FolderKanban,
  Palette,
  Box,
  BookOpen,
  UserRound,
  Mail,
  Menu,
  X,
} from "lucide-react";

const links = [
  {
    href: "/",
    label: "Inicio",
    icon: House,
  },
  {
    href: "/#proyectos",
    label: "Proyectos",
    icon: FolderKanban,
  },
  {
    href: "/canvas",
    label: "Canvas",
    icon: Palette,
  },
  {
    href: "/threejs",
    label: "Three.js",
    icon: Box,
  },
  {
    href: "/tutoriales",
    label: "Tutoriales",
    icon: BookOpen,
  },
  {
    href: "/sobre",
    label: "Sobre",
    icon: UserRound,
  },
  {
    href: "/contacto",
    label: "Contacto",
    icon: Mail,
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}

        <Link
          href="/"
          className="text-2xl font-bold tracking-wide text-white transition hover:text-cyan-400"
        >
          BCodeX
        </Link>

        {/* Desktop */}

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map(({ href, label, icon: Icon }) => (
            <Link
              key={label}
              href={href}
              className="flex items-center gap-2 text-sm text-zinc-400 transition hover:text-cyan-400"
            >
              <Icon size={18} />
              {label}
            </Link>
          ))}
        </nav>

        {/* Botón móvil */}

        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-white transition hover:bg-white/10 lg:hidden"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Menú móvil */}

      {open && (
        <nav className="border-t border-white/10 bg-zinc-950 lg:hidden">
          <div className="flex flex-col px-6 py-4">
            {links.map(({ href, label, icon: Icon }) => (
              <Link
                key={label}
                href={href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-zinc-300 transition hover:bg-white/10 hover:text-cyan-400"
              >
                <Icon size={20} />
                {label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
