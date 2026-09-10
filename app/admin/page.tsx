import { redirect } from "next/navigation";
import Link from "next/link";
import { createSupabaseServer } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

export default async function AdminPage() {
  const supabase = await createSupabaseServer();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // No hay sesión
  if (!user) {
    redirect("/login");
  }

  // Buscar perfil
  const profile = await prisma.profile.findUnique({
    where: {
      id: user.id,
    },
  });

  // No existe perfil
  if (!profile) {
    redirect("/");
  }

  // No es administrador
  if (profile.role !== "ADMIN") {
    redirect("/");
  }

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <p className="text-sm font-medium text-cyan-400">
            Panel de administración
          </p>

          <h1 className="mt-2 text-4xl font-bold text-white">
            Bienvenido a BCodex
          </h1>

          <p className="mt-3 text-zinc-400">
            Desde aquí podrás administrar los proyectos y tutoriales.
          </p>

          <p className="mt-2 text-sm text-zinc-600">
            Sesión iniciada como {profile.email}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* PROYECTOS */}
          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-xl font-semibold text-white">Proyectos</h2>

            <p className="mt-2 text-sm leading-6 text-zinc-500">
              Crea, modifica, publica u oculta proyectos de BCodex.
            </p>
            <Link
              href="/admin/proyectos"
              className="mt-6 inline-flex rounded-xl bg-cyan-400 px-5 py-3 font-medium text-black transition hover:bg-cyan-300"
            >
              Administrar proyectos
            </Link>
          </section>

          {/* TUTORIALES */}
          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-xl font-semibold text-white">Tutoriales</h2>

            <p className="mt-2 text-sm leading-6 text-zinc-500">
              Crea y administra los tutoriales publicados en BCodex.
            </p>
            <Link
              href="/admin/tutoriales"
              className="mt-6 inline-flex rounded-xl border border-white/10 px-5 py-3 font-medium text-white transition hover:bg-white/10"
            >
              Administrar tutoriales
            </Link>
          </section>
        </div>
      </div>
    </main>
  );
}
