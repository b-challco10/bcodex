import { NextResponse } from "next/server";

import { createSupabaseServer } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

interface Params {
  params: Promise<{
    id: string;
  }>;
}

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
| Obtiene un proyecto específico.
*/
export async function GET(
  _request: Request,
  { params }: Params,
) {
  try {
    const { error } = await getAdminUser();

    if (error) {
      return error;
    }

    const { id: idParam } = await params;
    const id = Number(idParam);

    if (!Number.isInteger(id)) {
      return NextResponse.json(
        { error: "ID de proyecto no válido." },
        { status: 400 },
      );
    }

    const project = await prisma.project.findUnique({
      where: {
        id,
      },
    });

    if (!project) {
      return NextResponse.json(
        { error: "Proyecto no encontrado." },
        { status: 404 },
      );
    }

    return NextResponse.json({
      project,
    });
  } catch (error) {
    console.error("ERROR OBTENIENDO PROYECTO:", error);

    return NextResponse.json(
      {
        error: "No se pudo obtener el proyecto.",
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
| Edita un proyecto específico.
*/
export async function PUT(
  request: Request,
  { params }: Params,
) {
  try {
    const { error } = await getAdminUser();

    if (error) {
      return error;
    }

    const { id: idParam } = await params;
    const id = Number(idParam);

    if (!Number.isInteger(id)) {
      return NextResponse.json(
        { error: "ID de proyecto no válido." },
        { status: 400 },
      );
    }

    const existingProject = await prisma.project.findUnique({
      where: {
        id,
      },
    });

    if (!existingProject) {
      return NextResponse.json(
        { error: "Proyecto no encontrado." },
        { status: 404 },
      );
    }

    const body = await request.json();

    const slug = String(body.slug || "").trim();
    const title = String(body.title || "").trim();
    const description = String(body.description || "").trim();
    const technology = String(body.technology || "").trim();
    const thumbnail = String(body.thumbnail || "").trim();
    const publicUrl = String(body.publicUrl || "").trim();

    const tags = Array.isArray(body.tags)
      ? body.tags
          .map((tag: unknown) => String(tag).trim())
          .filter(Boolean)
      : [];

    const html = String(body.html || "");
    const css = String(body.css || "");
    const js = String(body.js || "");

    const published =
      typeof body.published === "boolean"
        ? body.published
        : existingProject.published;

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

    const slugProject = await prisma.project.findUnique({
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
          error: "Ya existe otro proyecto con ese slug.",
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
        thumbnail: thumbnail || null,
        publicUrl: publicUrl || null,
        tags,
        html: html || null,
        css: css || null,
        js: js || null,
        published,
      },
    });

    return NextResponse.json({
      success: true,
      project,
    });
  } catch (error) {
    console.error("ERROR EDITANDO PROYECTO:", error);

    return NextResponse.json(
      {
        error: "No se pudo editar el proyecto.",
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
| Elimina un proyecto específico.
*/
export async function DELETE(
  _request: Request,
  { params }: Params,
) {
  try {
    const { error } = await getAdminUser();

    if (error) {
      return error;
    }

    const { id: idParam } = await params;
    const id = Number(idParam);

    if (!Number.isInteger(id)) {
      return NextResponse.json(
        { error: "ID de proyecto no válido." },
        { status: 400 },
      );
    }

    const project = await prisma.project.findUnique({
      where: {
        id,
      },
    });

    if (!project) {
      return NextResponse.json(
        { error: "Proyecto no encontrado." },
        { status: 404 },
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
    console.error("ERROR ELIMINANDO PROYECTO:", error);

    return NextResponse.json(
      {
        error: "No se pudo eliminar el proyecto.",
      },
      {
        status: 500,
      },
    );
  }
}