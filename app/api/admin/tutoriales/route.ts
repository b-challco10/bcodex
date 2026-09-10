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
| GET
|--------------------------------------------------------------------------
| Lista los tutoriales.
*/
export async function GET() {
  try {
    const { error } = await getAdminUser();

    if (error) {
      return error;
    }

    const tutorials = await prisma.tutorial.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({
      success: true,
      tutorials,
    });
  } catch (error) {
    console.error("ERROR OBTENIENDO TUTORIALES:", error);

    return NextResponse.json(
      {
        error: "Error interno.",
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
| Crea un tutorial.
*/
export async function POST(request: Request) {
  try {
    const { user, error } = await getAdminUser();

    if (error || !user) {
      return (
        error ||
        NextResponse.json(
          { error: "No autorizado." },
          { status: 403 },
        )
      );
    }

    const formData = await request.formData();

    const slug = String(formData.get("slug") || "").trim();
    const title = String(formData.get("title") || "").trim();
    const description = String(
      formData.get("description") || "",
    ).trim();
    const content = String(
      formData.get("content") || "",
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

    const existingTutorial = await prisma.tutorial.findUnique({
      where: {
        slug,
      },
    });

    if (existingTutorial) {
      return NextResponse.json(
        {
          error: "Ya existe un tutorial con ese slug.",
        },
        {
          status: 409,
        },
      );
    }

    const thumbnail = formData.get("thumbnail");

    let thumbnailUrl: string | null = null;

    /*
     * THUMBNAIL
     */
    if (thumbnail instanceof File && thumbnail.size > 0) {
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
            error: "El thumbnail no puede superar los 5 MB.",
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

      const fileName = `tutorial-${crypto.randomUUID()}.${extension}`;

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

    const tutorial = await prisma.tutorial.create({
      data: {
        slug,
        title,
        description,
        content,
        thumbnail: thumbnailUrl,
        published: true,
        authorId: user.id,
      },
    });

    return NextResponse.json({
      success: true,
      tutorial,
    });
  } catch (error) {
    console.error(
      "ERROR CREANDO TUTORIAL:",
      error,
    );

    return NextResponse.json(
      {
        error: "Error interno al crear el tutorial.",
      },
      {
        status: 500,
      },
    );
  }
}