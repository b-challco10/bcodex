"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Save, Loader2 } from "lucide-react";

interface Project {
  id: number;
  slug: string;
  title: string;
  description: string;
  technology: "Canvas" | "Three.js";
  thumbnail: string | null;
  publicUrl: string | null;
  tags: string[];
  html: string | null;
  css: string | null;
  js: string | null;
  published: boolean;
}

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default function EditarProyectoPage({ params }: Props) {
  const [id, setId] = useState("");

  const [project, setProject] = useState<Project | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProject() {
      const { id } = await params;

      setId(id);

      try {
        const response = await fetch(`/api/admin/proyectos/${id}`);

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "No se pudo cargar el proyecto.");
        }

        setProject(data.project);
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : "No se pudo cargar el proyecto.",
        );
      } finally {
        setLoading(false);
      }
    }

    loadProject();
  }, [params]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!project) return;

    setSaving(true);
    setError("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const data = {
      slug: String(formData.get("slug") || ""),
      title: String(formData.get("title") || ""),
      description: String(formData.get("description") || ""),
      technology: String(formData.get("technology") || ""),
      thumbnail: String(formData.get("thumbnail") || ""),
      publicUrl: String(formData.get("publicUrl") || ""),
      tags: String(formData.get("tags") || "")
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      html: String(formData.get("html") || ""),
      css: String(formData.get("css") || ""),
      js: String(formData.get("js") || ""),
      published: formData.get("published") === "on",
    };

    try {
      const response = await fetch(`/api/admin/proyectos/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "No se pudo actualizar el proyecto.");
      }

      window.location.href = "/admin/proyectos";
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "No se pudo actualizar el proyecto.",
      );

      setSaving(false);
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen px-6 py-12">
        <div className="mx-auto max-w-5xl">
          <div className="flex items-center gap-3 text-zinc-400">
            <Loader2 size={20} className="animate-spin" />
            Cargando proyecto...
          </div>
        </div>
      </main>
    );
  }

  if (error && !project) {
    return (
      <main className="min-h-screen px-6 py-12">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/admin/proyectos"
            className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white"
          >
            <ArrowLeft size={18} />
            Volver a proyectos
          </Link>

          <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-6 text-red-400">
            {error}
          </div>
        </div>
      </main>
    );
  }

  if (!project) {
    return null;
  }

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="mx-auto max-w-5xl">
        {/* VOLVER */}
        <Link
          href="/admin/proyectos"
          className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
        >
          <ArrowLeft size={18} />
          Volver a proyectos
        </Link>

        {/* CABECERA */}
        <div className="mb-10">
          <p className="text-sm font-medium text-cyan-400">Administración</p>

          <h1 className="mt-2 text-4xl font-bold text-white">
            Editar proyecto
          </h1>

          <p className="mt-3 text-zinc-400">
            Modifica la información y el código de tu proyecto.
          </p>
        </div>

        {/* FORMULARIO */}
        <form
          onSubmit={handleSubmit}
          className="space-y-8 rounded-3xl border border-white/10 bg-white/[0.03] p-8"
        >
          {/* DATOS PRINCIPALES */}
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
                defaultValue={project.title}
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
                defaultValue={project.slug}
                className="w-full rounded-xl border border-zinc-800 bg-black/30 px-4 py-3 text-white outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label
                htmlFor="technology"
                className="mb-2 block text-sm font-medium text-zinc-300"
              >
                Tecnología
              </label>

              <select
                id="technology"
                name="technology"
                required
                defaultValue={project.technology}
                className="w-full rounded-xl border border-zinc-800 bg-black/30 px-4 py-3 text-white outline-none focus:border-cyan-400"
              >
                <option value="Canvas">Canvas</option>

                <option value="Three.js">Three.js</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="thumbnail"
                className="mb-2 block text-sm font-medium text-zinc-300"
              >
                Thumbnail
              </label>

              <input
                id="thumbnail"
                name="thumbnail"
                defaultValue={project.thumbnail || ""}
                placeholder="/thumbnails/proyecto.png"
                className="w-full rounded-xl border border-zinc-800 bg-black/30 px-4 py-3 text-white outline-none focus:border-cyan-400"
              />

              {project.thumbnail && (
                <div className="mt-3 overflow-hidden rounded-xl border border-white/10">
                  <img
                    src={project.thumbnail}
                    alt="Thumbnail actual"
                    className="aspect-video w-full object-cover"
                  />
                </div>
              )}
            </div>
          </div>

          {/* DESCRIPCIÓN */}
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
              defaultValue={project.description}
              className="w-full resize-none rounded-xl border border-zinc-800 bg-black/30 px-4 py-3 text-white outline-none focus:border-cyan-400"
            />
          </div>

          {/* TAGS */}
          <div>
            <label
              htmlFor="tags"
              className="mb-2 block text-sm font-medium text-zinc-300"
            >
              Etiquetas
            </label>

            <input
              id="tags"
              name="tags"
              defaultValue={project.tags.join(", ")}
              placeholder="partículas, canvas, javascript"
              className="w-full rounded-xl border border-zinc-800 bg-black/30 px-4 py-3 text-white outline-none focus:border-cyan-400"
            />

            <p className="mt-2 text-xs text-zinc-600">
              Separa las etiquetas mediante comas.
            </p>
          </div>

          {/* URL */}
          <div>
            <label
              htmlFor="publicUrl"
              className="mb-2 block text-sm font-medium text-zinc-300"
            >
              URL pública
            </label>

            <input
              id="publicUrl"
              name="publicUrl"
              defaultValue={project.publicUrl || ""}
              placeholder="https://..."
              className="w-full rounded-xl border border-zinc-800 bg-black/30 px-4 py-3 text-white outline-none focus:border-cyan-400"
            />
          </div>

          {/* CÓDIGO */}
          <div>
            <h2 className="mb-5 text-xl font-semibold text-white">
              Código del proyecto
            </h2>

            <div className="grid gap-6 md:grid-cols-3">
              <div>
                <label
                  htmlFor="html"
                  className="mb-2 block text-sm font-medium text-zinc-300"
                >
                  HTML
                </label>

                <textarea
                  id="html"
                  name="html"
                  rows={16}
                  defaultValue={project.html || ""}
                  className="w-full rounded-xl border border-zinc-800 bg-black/30 px-4 py-3 font-mono text-sm text-white outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label
                  htmlFor="css"
                  className="mb-2 block text-sm font-medium text-zinc-300"
                >
                  CSS
                </label>

                <textarea
                  id="css"
                  name="css"
                  rows={16}
                  defaultValue={project.css || ""}
                  className="w-full rounded-xl border border-zinc-800 bg-black/30 px-4 py-3 font-mono text-sm text-white outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label
                  htmlFor="js"
                  className="mb-2 block text-sm font-medium text-zinc-300"
                >
                  JavaScript
                </label>

                <textarea
                  id="js"
                  name="js"
                  rows={16}
                  defaultValue={project.js || ""}
                  className="w-full rounded-xl border border-zinc-800 bg-black/30 px-4 py-3 font-mono text-sm text-white outline-none focus:border-cyan-400"
                />
              </div>
            </div>
          </div>

          {/* PUBLICADO */}
          <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
            <label className="flex cursor-pointer items-center gap-4">
              <input
                type="checkbox"
                name="published"
                defaultChecked={project.published}
                className="h-5 w-5 accent-cyan-400"
              />

              <div>
                <p className="font-medium text-white">Proyecto publicado</p>

                <p className="mt-1 text-sm text-zinc-500">
                  Si está desactivado, el proyecto no aparecerá en la página
                  principal.
                </p>
              </div>
            </label>
          </div>

          {/* ERROR */}
          {error && (
            <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
              {error}
            </div>
          )}

          {/* GUARDAR */}
          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-black transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <Save size={18} />
              )}

              {saving ? "Guardando..." : "Guardar cambios"}
            </button>

            <Link
              href="/admin/proyectos"
              className="inline-flex items-center rounded-xl border border-white/10 px-6 py-3 font-medium text-white transition hover:bg-white/10"
            >
              Cancelar
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}
