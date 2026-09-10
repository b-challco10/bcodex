"use client";

import { useEffect, useState } from "react";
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
  LogIn,
  ShieldCheck,
  LogOut,
} from "lucide-react";

import { createSupabaseClient } from "@/lib/supabase/client";

const supabase = createSupabaseClient();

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
  const [email, setEmail] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function loadUser() {
      try {
        const response = await fetch("/api/auth/me", {
          cache: "no-store",
        });

        const data = await response.json();

        if (!mounted) return;

        if (!data.user) {
          setEmail(null);
          setIsAdmin(false);
          return;
        }

        setEmail(data.user.email ?? null);
        setIsAdmin(data.isAdmin === true);
      } catch (error) {
        console.error("Error cargando usuario:", error);

        if (!mounted) return;

        setEmail(null);
        setIsAdmin(false);
      }
    }

    loadUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      loadUser();
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  async function handleLogout() {
    await supabase.auth.signOut();

    setEmail(null);
    setIsAdmin(false);
    setOpen(false);

    window.location.href = "/";
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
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

          {isAdmin && (
            <Link
              href="/admin"
              className="flex items-center gap-2 text-sm font-medium text-cyan-400 transition hover:text-cyan-300"
            >
              <ShieldCheck size={18} />
              Administración
            </Link>
          )}

          {email ? (
            <div className="flex items-center gap-3 border-l border-white/10 pl-6">
              <span
                className="max-w-44 truncate text-sm text-zinc-400"
                title={email}
              >
                {email}
              </span>

              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-zinc-400 transition hover:bg-white/10 hover:text-red-400"
              >
                <LogOut size={17} />
                Salir
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2 text-sm font-semibold text-black transition hover:bg-cyan-300"
            >
              <LogIn size={17} />
              Iniciar sesión
            </Link>
          )}
        </nav>

        {/* Mobile */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-white transition hover:bg-white/10 lg:hidden"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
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

            {isAdmin && (
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-xl px-4 py-3 font-medium text-cyan-400 transition hover:bg-white/10"
              >
                <ShieldCheck size={20} />
                Administración
              </Link>
            )}

            <div className="my-3 border-t border-white/10" />

            {email ? (
              <>
                <div className="px-4 py-3">
                  <p className="text-xs text-zinc-600">
                    Sesión iniciada como
                  </p>

                  <p className="mt-1 truncate text-sm text-zinc-300">
                    {email}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-left text-zinc-300 transition hover:bg-white/10 hover:text-red-400"
                >
                  <LogOut size={20} />
                  Cerrar sesión
                </button>
              </>
            ) : (
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-xl bg-cyan-400 px-4 py-3 font-semibold text-black transition hover:bg-cyan-300"
              >
                <LogIn size={20} />
                Iniciar sesión
              </Link>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}