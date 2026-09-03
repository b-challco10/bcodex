import { redirect } from "next/navigation";

import { createSupabaseServer } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

export default async function AuthRedirectPage() {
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
    select: {
      role: true,
    },
  });

  if (profile?.role === "ADMIN") {
    redirect("/admin");
  }

  redirect("/");
}
