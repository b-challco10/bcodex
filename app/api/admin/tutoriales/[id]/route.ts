import { NextResponse } from "next/server";
import { createSupabaseServer } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

interface Props {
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
        { error: "No autorizado." },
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
| PUT
|--------------------------------------------------------------------------
*/
export async function PUT(
  request: Request,
  { params }: Props,
) {
  try {
    const { error } = await getAdminUser();

    if (error) {
      return error;
    }

    const { id } = await params;
    const tutorialId = Number(id);

    if (!Number.isInteger(tutorialId)) {
      return NextResponse.json(
        {
          error: "ID de tutorial no válido.",
        },
        {
          status: 400,
        },
      );
    }

    const existingTutorial =
      await prisma.tutorial.findUnique({
        where: {
          id: tutorialId,
        },
      });

    if (!existingTutorial) {
      return NextResponse.json(
        {
          error: "Tutorial no encontrado.",
        },
        {
          status: 404,
        },
      );
    }

    const body = await request.json();

    const slug = String(body.slug || "").trim();
    const title = String(body.title || "").trim();
    const description = String(
      body.description || "",
    ).trim();
    const content = String(
      body.content || "",
    ).trim();

    if (!slug || !title || !description || !content) {
      return NextResponse.json(
        {
          error: "Faltan campos obligatorios.",
        },
        {
          status: 400,
        },
      );
    }

    const duplicate = await prisma.tutorial.findFirst({
      where: {
        slug,
        NOT: {
          id: tutorialId,
        },
      },
    });

    if (duplicate) {
      return NextResponse.json(
        {
          error: "Ya existe otro tutorial con ese slug.",
        },
        {
          status: 409,
        },
      );
    }

    const tutorial = await prisma.tutorial.update({
      where: {
        id: tutorialId,
      },
      data: {
        slug,
        title,
        description,
        content,
      },
    });

    return NextResponse.json({
      success: true,
      tutorial,
    });
  } catch (error) {
    console.error(
      "ERROR EDITANDO TUTORIAL:",
      error,
    );

    return NextResponse.json(
      {
        error: "Error interno al editar el tutorial.",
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
*/
export async function DELETE(
  request: Request,
  { params }: Props,
) {
  try {
    const { error } = await getAdminUser();

    if (error) {
      return error;
    }

    const { id } = await params;
    const tutorialId = Number(id);

    if (!Number.isInteger(tutorialId)) {
      return NextResponse.json(
        {
          error: "ID de tutorial no válido.",
        },
        {
          status: 400,
        },
      );
    }

    const tutorial =
      await prisma.tutorial.findUnique({
        where: {
          id: tutorialId,
        },
      });

    if (!tutorial) {
      return NextResponse.json(
        {
          error: "Tutorial no encontrado.",
        },
        {
          status: 404,
        },
      );
    }

    await prisma.tutorial.delete({
      where: {
        id: tutorialId,
      },
    });

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error(
      "ERROR ELIMINANDO TUTORIAL:",
      error,
    );

    return NextResponse.json(
      {
        error: "Error interno al eliminar el tutorial.",
      },
      {
        status: 500,
      },
    );
  }
}
export async function POST(
  request: Request,
  { params }: Props,
) {
  try {
    const { error } = await getAdminUser();

    if (error) {
      return error;
    }

    const { id } = await params;
    const tutorialId = Number(id);

    if (!Number.isInteger(tutorialId)) {
      return NextResponse.json(
        {
          error: "ID de tutorial no válido.",
        },
        {
          status: 400,
        },
      );
    }

    const tutorial = await prisma.tutorial.findUnique({
      where: {
        id: tutorialId,
      },
    });

    if (!tutorial) {
      return NextResponse.json(
        {
          error: "Tutorial no encontrado.",
        },
        {
          status: 404,
        },
      );
    }

    await prisma.tutorial.delete({
      where: {
        id: tutorialId,
      },
    });

    return NextResponse.redirect(
      new URL("/admin/tutoriales", request.url),
      303,
    );
  } catch (error) {
    console.error(
      "ERROR ELIMINANDO TUTORIAL:",
      error,
    );

    return NextResponse.json(
      {
        error: "Error interno al eliminar el tutorial.",
      },
      {
        status: 500,
      },
    );
  }
}