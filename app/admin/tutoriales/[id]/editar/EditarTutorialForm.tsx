"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";

interface Tutorial {
  id: number;
  slug: string;
  title: string;
  description: string;
  content: string;
}

interface Props {
  tutorial: Tutorial;
}

export default function EditarTutorialForm({ tutorial }: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setError("");

    const formData = new FormData(event.currentTarget);

    const data = {
      title: String(formData.get("title") || "").trim(),
      slug: String(formData.get("slug") || "").trim(),
      description: String(formData.get("description") || "").trim(),
      content: String(formData.get("content") || "").trim(),
    };

    try {
      const response = await fetch(`/api/admin/tutoriales/${tutorial.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "No se pudo actualizar el tutorial.");
      }

      window.location.href = "/admin/tutoriales";
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "No se pudo actualizar el tutorial.",
      );

      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/admin/tutoriales"
          className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
        >
          <ArrowLeft size={18} />
          Volver a tutoriales
        </Link>

        <div className="mb-10">
          <p className="text-sm font-medium text-cyan-400">Administración</p>

          <h1 className="mt-2 text-4xl font-bold text-white">
            Editar tutorial
          </h1>

          <p className="mt-3 text-zinc-400">
            Modifica la información del tutorial.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-8 rounded-3xl border border-white/10 bg-white/[0.03] p-8"
        >
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label
                htmlFor="title"
                className="mb-2 block text-sm font-medium text-zinc-300"
              >
                Título
              </label>

              <input
                id="title"
                name="title"
                required
                defaultValue={tutorial.title}
                className="w-full rounded-xl border border-zinc-800 bg-black/30 px-4 py-3 text-white outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label
                htmlFor="slug"
                className="mb-2 block text-sm font-medium text-zinc-300"
              >
                Slug
              </label>

              <input
                id="slug"
                name="slug"
                required
                defaultValue={tutorial.slug}
                className="w-full rounded-xl border border-zinc-800 bg-black/30 px-4 py-3 text-white outline-none focus:border-cyan-400"
              />

              <p className="mt-2 text-xs text-zinc-600">
                Se utilizará en la URL del tutorial.
              </p>
            </div>
          </div>

          <div>
            <label
              htmlFor="description"
              className="mb-2 block text-sm font-medium text-zinc-300"
            >
              Descripción
            </label>

            <textarea
              id="description"
              name="description"
              required
              rows={4}
              defaultValue={tutorial.description}
              className="w-full resize-none rounded-xl border border-zinc-800 bg-black/30 px-4 py-3 text-white outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label
              htmlFor="content"
              className="mb-2 block text-sm font-medium text-zinc-300"
            >
              Contenido
            </label>

            <textarea
              id="content"
              name="content"
              required
              rows={16}
              defaultValue={tutorial.content}
              className="w-full resize-y rounded-xl border border-zinc-800 bg-black/30 px-4 py-3 font-mono text-sm leading-6 text-white outline-none focus:border-cyan-400"
            />
          </div>

          {error && (
            <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
              {error}
            </div>
          )}

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Link
              href="/admin/tutoriales"
              className="inline-flex items-center justify-center rounded-xl border border-white/10 px-6 py-3 font-medium text-zinc-300 transition hover:bg-white/10 hover:text-white"
            >
              Cancelar
            </Link>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-black transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Save size={18} />

              {loading ? "Guardando..." : "Guardar cambios"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
