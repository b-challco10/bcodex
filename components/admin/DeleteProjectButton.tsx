"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";

interface Props {
  id: number;
  title: string;
}

export default function DeleteProjectButton({ id, title }: Props) {
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    const confirmed = window.confirm(
      `¿Seguro que quieres eliminar "${title}"?\n\nEsta acción no se puede deshacer.`,
    );

    if (!confirmed) return;

    setLoading(true);

    try {
      const response = await fetch("/api/admin/proyectos", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "No se pudo eliminar el proyecto.");
      }

      window.location.reload();
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "No se pudo eliminar el proyecto.",
      );

      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={loading}
      className="inline-flex items-center gap-2 rounded-xl border border-red-500/20 px-4 py-2.5 text-sm font-medium text-red-400 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-40"
    >
      <Trash2 size={16} />

      {loading ? "Eliminando..." : "Eliminar"}
    </button>
  );
}
