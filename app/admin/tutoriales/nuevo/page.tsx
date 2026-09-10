"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Save,
  Image as ImageIcon,
  X,
} from "lucide-react";

export default function NuevoTutorialPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [thumbnailPreview, setThumbnailPreview] = useState("");
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);

  function handleThumbnailChange(
    event: React.ChangeEvent<HTMLInputElement>,
  ) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      setError("El thumbnail debe ser una imagen.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("La imagen no puede superar los 5 MB.");
      event.target.value = "";
      return;
    }

    setError("");
    setThumbnailFile(file);

    const previewUrl = URL.createObjectURL(file);
    setThumbnailPreview(previewUrl);
  }

  function removeThumbnail() {
    setThumbnailFile(null);
    setThumbnailPreview("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setError("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    if (thumbnailFile) {
      formData.set("thumbnail", thumbnailFile);
    } else {
      formData.delete("thumbnail");
    }

    try {
      const response = await fetch("/api/admin/tutoriales", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "No se pudo crear el tutorial.",
        );
      }

      window.location.href = "/admin/tutoriales";
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "No se pudo crear el tutorial.",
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
          <p className="text-sm font-medium text-cyan-400">
            Administración
          </p>

          <h1 className="mt-2 text-4xl font-bold text-white">
            Nuevo tutorial
          </h1>

          <p className="mt-3 text-zinc-400">
            Añade un nuevo tutorial a BCodex.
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
                placeholder="Cómo crear una animación con Canvas"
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
                placeholder="crear-animacion-con-canvas"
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
              placeholder="Describe brevemente de qué trata este tutorial..."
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
              placeholder="Escribe aquí el contenido completo del tutorial..."
              className="w-full resize-y rounded-xl border border-zinc-800 bg-black/30 px-4 py-3 font-mono text-sm leading-6 text-white outline-none focus:border-cyan-400"
            />

            <p className="mt-2 text-xs text-zinc-600">
              Puedes escribir el contenido completo del tutorial.
            </p>
          </div>

          <div>
            <label
              htmlFor="thumbnail"
              className="mb-2 block text-sm font-medium text-zinc-300"
            >
              Thumbnail
            </label>

            {!thumbnailPreview ? (
              <label
                htmlFor="thumbnail"
                className="flex min-h-40 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-zinc-700 bg-black/30 px-4 py-6 text-center transition hover:border-cyan-400 hover:bg-white/[0.03]"
              >
                <ImageIcon
                  size={30}
                  className="mb-2 text-zinc-500"
                />

                <span className="text-sm font-medium text-zinc-300">
                  Seleccionar imagen
                </span>

                <span className="mt-1 text-xs text-zinc-600">
                  PNG, JPG, WEBP o GIF · máximo 5 MB
                </span>

                <input
                  id="thumbnail"
                  name="thumbnail"
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/gif"
                  onChange={handleThumbnailChange}
                  className="hidden"
                />
              </label>
            ) : (
              <div className="relative overflow-hidden rounded-xl border border-white/10 bg-black">
                <img
                  src={thumbnailPreview}
                  alt="Vista previa del thumbnail"
                  className="aspect-video w-full object-cover"
                />

                <button
                  type="button"
                  onClick={removeThumbnail}
                  className="absolute right-3 top-3 rounded-lg bg-black/80 p-2 text-white transition hover:bg-red-500"
                  aria-label="Eliminar thumbnail"
                >
                  <X size={18} />
                </button>

                <div className="absolute bottom-0 left-0 right-0 bg-black/70 px-3 py-2 text-xs text-zinc-300">
                  {thumbnailFile?.name}
                </div>
              </div>
            )}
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

              {loading
                ? "Guardando..."
                : "Guardar tutorial"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}