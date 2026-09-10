import { redirect } from "next/navigation";
import Link from "next/link";
import { Plus, Pencil, Trash2, Eye, EyeOff, ArrowLeft } from "lucide-react";

import { createSupabaseServer } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

export default async function TutorialesAdminPage() {
  const supabase = await createSupabaseServer();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const profile = await prisma.profile.findUnique({
    where: {
      id: user.id,
    },
  });

  if (!profile || profile.role !== "ADMIN") {
    redirect("/");
  }

  const tutorials = await prisma.tutorial.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Link
              href="/admin"
              className="mb-5 inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
            >
              <ArrowLeft size={18} />
              Volver al panel
            </Link>

            <p className="text-sm font-medium text-cyan-400">Administración</p>

            <h1 className="mt-2 text-4xl font-bold text-white">Tutoriales</h1>

            <p className="mt-3 text-zinc-400">
              Administra los tutoriales publicados en BCodex.
            </p>
          </div>

          <Link
            href="/admin/tutoriales/nuevo"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 font-semibold text-black transition hover:bg-cyan-300"
          >
            <Plus size={18} />
            Nuevo tutorial
          </Link>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
          {tutorials.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <p className="text-lg font-medium text-white">
                No hay tutoriales todavía.
              </p>

              <p className="mt-2 text-sm text-zinc-500">
                Crea tu primer tutorial desde el botón "Nuevo tutorial".
              </p>
            </div>
          ) : (
            <div className="divide-y divide-white/10">
              {tutorials.map((tutorial) => (
                <div
                  key={tutorial.id}
                  className="flex flex-col gap-5 p-5 transition hover:bg-white/[0.03] md:flex-row md:items-center md:justify-between"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="h-20 w-28 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-zinc-900">
                      {tutorial.thumbnail ? (
                        <img
                          src={tutorial.thumbnail}
                          alt={tutorial.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-xs text-zinc-600">
                          Sin imagen
                        </div>
                      )}
                    </div>

                    <div className="min-w-0">
                      <h2 className="truncate text-lg font-semibold text-white">
                        {tutorial.title}
                      </h2>

                      <p className="mt-1 truncate text-sm text-zinc-500">
                        /tutoriales/{tutorial.slug}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        {tutorial.published ? (
                          <span className="inline-flex items-center gap-1 rounded-lg bg-green-400/10 px-2.5 py-1 text-xs font-medium text-green-400">
                            <Eye size={13} />
                            Publicado
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-lg bg-zinc-500/10 px-2.5 py-1 text-xs font-medium text-zinc-500">
                            <EyeOff size={13} />
                            Oculto
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/tutoriales/${tutorial.slug}`}
                      target="_blank"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-zinc-300 transition hover:bg-white/10 hover:text-white"
                    >
                      <Eye size={16} />
                      Ver
                    </Link>

                    <Link
                      href={`/admin/tutoriales/${tutorial.id}/editar`}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-zinc-300 transition hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-400"
                    >
                      <Pencil size={16} />
                      Editar
                    </Link>

                    <form
                      action={`/api/admin/tutoriales/${tutorial.id}`}
                      method="POST"
                    >
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-xl border border-red-500/20 px-4 py-2.5 text-sm font-medium text-red-400 transition hover:bg-red-500/10"
                      >
                        <Trash2 size={16} />
                        Eliminar
                      </button>
                    </form>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <p className="mt-4 text-sm text-zinc-600">
          {tutorials.length}{" "}
          {tutorials.length === 1 ? "tutorial" : "tutoriales"} registrados
        </p>
      </div>
    </main>
  );
}
