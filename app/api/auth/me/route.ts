import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createSupabaseServer } from "@/lib/supabase/server";

export async function GET() {
  try {
    const supabase = await createSupabaseServer();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({
        user: null,
        isAdmin: false,
      });
    }

    const profile = await prisma.profile.findUnique({
      where: {
        id: user.id,
      },
      select: {
        role: true,
      },
    });

    return NextResponse.json({
      user: {
        email: user.email ?? null,
      },
      isAdmin: profile?.role === "ADMIN",
    });
  } catch (error) {
    console.error("Error obteniendo usuario:", error);

    return NextResponse.json(
      {
        user: null,
        isAdmin: false,
      },
      { status: 500 }
    );
  }
}