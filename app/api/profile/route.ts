import { NextResponse } from "next/server";
import { createSupabaseServer } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const supabase = await createSupabaseServer();

    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user) {
      return NextResponse.json({ error: "No autenticado" }, { status: 401 });
    }

    const profile = await prisma.profile.upsert({
      where: {
        id: user.id,
      },
      update: {
        email: user.email ?? "",
      },
      create: {
        id: user.id,
        email: user.email ?? "",
      },
    });

    return NextResponse.json(profile);
  } catch (error) {
    console.error("PROFILE_ERROR:", error);

    return NextResponse.json(
      { error: "No se pudo obtener el perfil." },
      { status: 500 },
    );
  }
}
