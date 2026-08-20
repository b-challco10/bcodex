import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(request: Request) {
  // ✅ Instanciación segura dentro de la función
  const resend = new Resend(process.env.RESEND_API_KEY || "re_temp");

  try {
    const body = await request.json();

    const email = String(body.email || "").trim();
    const message = String(body.message || "").trim();

    if (!email || !message) {
      return NextResponse.json(
        {
          error: "El correo y el mensaje son obligatorios.",
        },
        { status: 400 },
      );
    }

    const { error } = await resend.emails.send({
      from: "BCodex <onboarding@resend.dev>",
      to: process.env.CONTACT_EMAIL!,
      replyTo: email,
      subject: "Nuevo mensaje desde BCodex",
      text: `
Nuevo mensaje recibido desde BCodex.

Correo del visitante:
${email}

Mensaje:
${message}
      `,
    });

    if (error) {
      console.error(error);

      return NextResponse.json(
        {
          error: "No se pudo enviar el mensaje.",
        },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Ocurrió un error al procesar el mensaje.",
      },
      { status: 500 },
    );
  }
}