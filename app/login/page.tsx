"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { Mail, Lock, LogIn, ArrowLeft } from "lucide-react";
import { createSupabaseClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const supabase = createSupabaseClient();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError("El correo o la contraseña no son correctos.");
      setLoading(false);
      return;
    }

    setSuccess("Inicio de sesión correcto.");

    window.location.href = "/";
  }

  return (
    <main className="min-h-screen px-6 py-16">
      <div className="mx-auto max-w-md">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
        >
          <ArrowLeft size={18} />
          Volver al inicio
        </Link>

        <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl">
          <div className="mb-8">
            <div className="mb-5 inline-flex rounded-xl bg-cyan-400/10 p-3 text-cyan-400">
              <LogIn size={22} />
            </div>

            <h1 className="text-3xl font-bold text-white">Iniciar sesión</h1>

            <p className="mt-2 text-sm leading-6 text-zinc-500">
              Accede a tu cuenta de BCodex.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-zinc-300"
              >
                Correo electrónico
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
                />

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="tu@email.com"
                  required
                  className="w-full rounded-xl border border-zinc-800 bg-black/30 py-3.5 pl-11 pr-4 text-white outline-none transition placeholder:text-zinc-600 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-zinc-300"
              >
                Contraseña
              </label>

              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
                />

                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full rounded-xl border border-zinc-800 bg-black/30 py-3.5 pl-11 pr-4 text-white outline-none transition placeholder:text-zinc-600 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10"
                />
              </div>
            </div>

            {error && (
              <p className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                {error}
              </p>
            )}

            {success && (
              <p className="rounded-xl border border-cyan-500/20 bg-cyan-500/10 px-4 py-3 text-sm text-cyan-300">
                {success}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3.5 font-semibold text-black transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <LogIn size={18} />
              {loading ? "Iniciando sesión..." : "Iniciar sesión"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-zinc-500">
            ¿Todavía no tienes una cuenta?{" "}
            <Link
              href="/registro"
              className="font-medium text-cyan-400 transition hover:text-cyan-300"
            >
              Crear cuenta
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
