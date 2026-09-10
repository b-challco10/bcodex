import { NextResponse } from "next/server";

import { createSupabaseServer } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

async function getAdminUser() {
  const supabase = await createSupabaseServer();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      user: null,
      error: NextResponse.json(
        { error: "No autenticado." },
        { status: 401 },
      ),
    };
  }

  const profile = await prisma.profile.findUnique({
    where: {
      id: user.id,
    },
  });

  if (!profile || profile.role !== "ADMIN") {
    return {
      user: null,
      error: NextResponse.json(
        { error: "No tienes permisos de administrador." },
        { status: 403 },
      ),
    };
  }

  return {
    user,
    error: null,
  };
}

/*
|--------------------------------------------------------------------------
| GET
|--------------------------------------------------------------------------
| Obtiene todos los proyectos creados desde el panel.
*/
export async function GET() {
  try {
    const { error } = await getAdminUser();

    if (error) {
      return error;
    }

    const projects = await prisma.project.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({
      projects,
    });
  } catch (error) {
    console.error("ERROR OBTENIENDO PROYECTOS:", error);

    return NextResponse.json(
      {
        error: "No se pudieron obtener los proyectos.",
      },
      {
        status: 500,
      },
    );
  }
}

/*
|--------------------------------------------------------------------------
| POST
|--------------------------------------------------------------------------
| Crea un proyecto nuevo.
*/
export async function POST(request: Request) {
  try {
    const { user, error } = await getAdminUser();

    if (error || !user) {
      return (
        error ||
        NextResponse.json(
          { error: "No autenticado." },
          { status: 401 },
        )
      );
    }

    const formData = await request.formData();

    const slug = String(formData.get("slug") || "").trim();
    const title = String(formData.get("title") || "").trim();

    const description = String(
      formData.get("description") || "",
    ).trim();

    const technology = String(
      formData.get("technology") || "",
    ).trim();

    const publicUrl = String(
      formData.get("publicUrl") || "",
    ).trim();

    const tagsRaw = String(formData.get("tags") || "");

    const html = String(formData.get("html") || "");
    const css = String(formData.get("css") || "");
    const js = String(formData.get("js") || "");

    const thumbnail = formData.get("thumbnail");

    if (!slug || !title || !description || !technology) {
      return NextResponse.json(
        {
          error: "Faltan campos obligatorios.",
        },
        {
          status: 400,
        },
      );
    }

    if (
      technology !== "Canvas" &&
      technology !== "Three.js"
    ) {
      return NextResponse.json(
        {
          error: "Tecnología no válida.",
        },
        {
          status: 400,
        },
      );
    }

    const existingProject =
      await prisma.project.findUnique({
        where: {
          slug,
        },
      });

    if (existingProject) {
      return NextResponse.json(
        {
          error: "Ya existe un proyecto con ese slug.",
        },
        {
          status: 409,
        },
      );
    }

    /*
     * THUMBNAIL
     */
    let thumbnailUrl: string | null = null;

    if (
      thumbnail instanceof File &&
      thumbnail.size > 0
    ) {
      if (!thumbnail.type.startsWith("image/")) {
        return NextResponse.json(
          {
            error: "El thumbnail debe ser una imagen.",
          },
          {
            status: 400,
          },
        );
      }

      const maxSize = 5 * 1024 * 1024;

      if (thumbnail.size > maxSize) {
        return NextResponse.json(
          {
            error:
              "El thumbnail no puede superar los 5 MB.",
          },
          {
            status: 400,
          },
        );
      }

      const extension =
        thumbnail.name
          .split(".")
          .pop()
          ?.toLowerCase() || "png";

      const fileName = `${crypto.randomUUID()}.${extension}`;

      const buffer = await thumbnail.arrayBuffer();

      const supabase = await createSupabaseServer();

      const { error: uploadError } =
        await supabase.storage
          .from("thumbnails")
          .upload(fileName, buffer, {
            contentType: thumbnail.type,
            upsert: false,
          });

      if (uploadError) {
        console.error(
          "ERROR SUBIENDO THUMBNAIL:",
          uploadError,
        );

        return NextResponse.json(
          {
            error:
              "No se pudo subir el thumbnail a Supabase.",
          },
          {
            status: 500,
          },
        );
      }

      const {
        data: { publicUrl },
      } = supabase.storage
        .from("thumbnails")
        .getPublicUrl(fileName);

      thumbnailUrl = publicUrl;
    }

    const tags = tagsRaw
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);

    const project = await prisma.project.create({
      data: {
        slug,
        title,
        description,
        technology,
        thumbnail: thumbnailUrl,
        publicUrl: publicUrl || null,
        tags,
        html: html || null,
        css: css || null,
        js: js || null,
        published: true,
        authorId: user.id,
      },
    });

    return NextResponse.json({
      success: true,
      project,
    });
  } catch (error) {
    console.error(
      "ERROR CREANDO PROYECTO:",
      error,
    );

    return NextResponse.json(
      {
        error:
          "Error interno al crear el proyecto.",
      },
      {
        status: 500,
      },
    );
  }
}

/*
|--------------------------------------------------------------------------
| PUT
|--------------------------------------------------------------------------
| Edita un proyecto.
*/
export async function PUT(request: Request) {
  try {
    const { error } = await getAdminUser();

    if (error) {
      return error;
    }

    const body = await request.json();

    const id = Number(body.id);

    if (!Number.isInteger(id)) {
      return NextResponse.json(
        {
          error: "ID de proyecto no válido.",
        },
        {
          status: 400,
        },
      );
    }

    const existingProject =
      await prisma.project.findUnique({
        where: {
          id,
        },
      });

    if (!existingProject) {
      return NextResponse.json(
        {
          error: "Proyecto no encontrado.",
        },
        {
          status: 404,
        },
      );
    }

    const slug = String(body.slug || "").trim();
    const title = String(body.title || "").trim();

    const description = String(
      body.description || "",
    ).trim();

    const technology = String(
      body.technology || "",
    ).trim();

    const publicUrl = String(
      body.publicUrl || "",
    ).trim();

    const tags = Array.isArray(body.tags)
      ? body.tags
          .map((tag: unknown) =>
            String(tag).trim(),
          )
          .filter(Boolean)
      : [];

    const html = String(body.html || "");
    const css = String(body.css || "");
    const js = String(body.js || "");

    if (!slug || !title || !description || !technology) {
      return NextResponse.json(
        {
          error: "Faltan campos obligatorios.",
        },
        {
          status: 400,
        },
      );
    }

    if (
      technology !== "Canvas" &&
      technology !== "Three.js"
    ) {
      return NextResponse.json(
        {
          error: "Tecnología no válida.",
        },
        {
          status: 400,
        },
      );
    }

    const slugProject =
      await prisma.project.findUnique({
        where: {
          slug,
        },
      });

    if (
      slugProject &&
      slugProject.id !== id
    ) {
      return NextResponse.json(
        {
          error:
            "Ya existe otro proyecto con ese slug.",
        },
        {
          status: 409,
        },
      );
    }

    const project = await prisma.project.update({
      where: {
        id,
      },
      data: {
        slug,
        title,
        description,
        technology,
        publicUrl: publicUrl || null,
        tags,
        html: html || null,
        css: css || null,
        js: js || null,
      },
    });

    return NextResponse.json({
      success: true,
      project,
    });
  } catch (error) {
    console.error(
      "ERROR EDITANDO PROYECTO:",
      error,
    );

    return NextResponse.json(
      {
        error:
          "No se pudo editar el proyecto.",
      },
      {
        status: 500,
      },
    );
  }
}

/*
|--------------------------------------------------------------------------
| DELETE
|--------------------------------------------------------------------------
| Elimina un proyecto.
*/
export async function DELETE(request: Request) {
  try {
    const { error } = await getAdminUser();

    if (error) {
      return error;
    }

    const body = await request.json();

    const id = Number(body.id);

    if (!Number.isInteger(id)) {
      return NextResponse.json(
        {
          error: "ID de proyecto no válido.",
        },
        {
          status: 400,
        },
      );
    }

    const project =
      await prisma.project.findUnique({
        where: {
          id,
        },
      });

    if (!project) {
      return NextResponse.json(
        {
          error: "Proyecto no encontrado.",
        },
        {
          status: 404,
        },
      );
    }

    await prisma.project.delete({
      where: {
        id,
      },
    });

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error(
      "ERROR ELIMINANDO PROYECTO:",
      error,
    );

    return NextResponse.json(
      {
        error:
          "No se pudo eliminar el proyecto.",
      },
      {
        status: 500,
      },
    );
  }
}