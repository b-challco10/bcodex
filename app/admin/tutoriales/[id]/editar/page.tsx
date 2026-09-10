import { notFound, redirect } from "next/navigation";
import { createSupabaseServer } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import EditarTutorialForm from "./EditarTutorialForm";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditarTutorialPage({ params }: Props) {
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

  const { id } = await params;
  const tutorialId = Number(id);

  if (!Number.isInteger(tutorialId)) {
    notFound();
  }

  const tutorial = await prisma.tutorial.findUnique({
    where: {
      id: tutorialId,
    },
  });

  if (!tutorial) {
    notFound();
  }

  return (
    <EditarTutorialForm
      tutorial={{
        id: tutorial.id,
        slug: tutorial.slug,
        title: tutorial.title,
        description: tutorial.description,
        content: tutorial.content,
      }}
    />
  );
}
