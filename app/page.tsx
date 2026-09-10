import { prisma } from "@/lib/prisma";
import { animations } from "@/data/animations";

import HomeProjects from "@/components/layout/HomeProjects";

export const dynamic = "force-dynamic";

export default async function Home() {
  const databaseProjects = await prisma.project.findMany({
    where: {
      published: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  const adminProjects = databaseProjects.map((project) => ({
    id: 100000 + project.id,
    slug: project.slug,
    title: project.title,
    description: project.description,

    technology:
      project.technology === "Three.js"
        ? ("Three.js" as const)
        : ("Canvas" as const),

    thumbnail:
      project.thumbnail || "/thumbnails/placeholder.png",

    tags: project.tags,

    path: "",

    publicUrl: project.publicUrl || "",

    source: {
      html: project.html || "",
      css: project.css || "",
      js: project.js || "",
    },
  }));

  const allProjects = [
    ...adminProjects,
    ...animations,
  ];

  return <HomeProjects projects={allProjects} />;
}