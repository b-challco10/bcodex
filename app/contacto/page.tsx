"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import {
  ArrowLeft,
  Mail,
  MessageCircle,
  Send,
  Lightbulb,
  Bug,
  HelpCircle,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";

export default function ContactoPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim() || !message.trim()) {
      return;
    }

    setStatus("sending");

    try {
      const response = await fetch("/api/contacto", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          message,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "No se pudo enviar el mensaje.");
      }

      setStatus("success");
      setEmail("");
      setMessage("");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="mx-auto max-w-5xl">
        {/* Volver */}

        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-zinc-400 transition hover:text-white"
        >
          <ArrowLeft size={18} />
          Volver al inicio
        </Link>

        {/* Encabezado */}

        <section className="mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
            <MessageCircle size={16} />
            Estamos en contacto
          </div>

          <h1 className="mt-6 text-4xl font-black text-white md:text-5xl">
            ¿Tienes algo que decir?
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-400">
            Si tienes una pregunta, encontraste un problema o quieres compartir
            una sugerencia sobre BCodeX, puedes escribirme directamente.
          </p>
        </section>

        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
          {/* Formulario */}

          <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl md:p-8">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white">
                Envíame un mensaje
              </h2>

              <p className="mt-2 text-sm text-zinc-500">
                Solo necesito tu correo y tu mensaje para poder responderte.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Correo */}

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-zinc-300"
                >
                  Correo electrónico
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
                  />

                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="tu@email.com"
                    required
                    disabled={status === "sending"}
                    className="
                      w-full
                      rounded-xl
                      border
                      border-zinc-800
                      bg-black/30
                      py-3.5
                      pl-11
                      pr-4
                      text-white
                      outline-none
                      transition
                      placeholder:text-zinc-600
                      focus:border-cyan-400
                      focus:ring-2
                      focus:ring-cyan-400/10
                      disabled:cursor-not-allowed
                      disabled:opacity-50
                    "
                  />
                </div>
              </div>

              {/* Mensaje */}

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-zinc-300"
                  >
                    Mensaje
                  </label>

                  <span className="text-xs text-zinc-600">
                    Sé tan detallado como quieras
                  </span>
                </div>

                <textarea
                  id="message"
                  name="message"
                  rows={7}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Escribe aquí tu pregunta, sugerencia o comentario..."
                  required
                  disabled={status === "sending"}
                  className="
                    w-full
                    resize-y
                    rounded-xl
                    border
                    border-zinc-800
                    bg-black/30
                    px-4
                    py-3.5
                    text-white
                    outline-none
                    transition
                    placeholder:text-zinc-600
                    focus:border-cyan-400
                    focus:ring-2
                    focus:ring-cyan-400/10
                    disabled:cursor-not-allowed
                    disabled:opacity-50
                  "
                />
              </div>

              {/* Estado de éxito */}

              {status === "success" && (
                <div className="flex items-start gap-3 rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-sm text-emerald-300">
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0" />

                  <div>
                    <p className="font-medium">Mensaje enviado correctamente</p>

                    <p className="mt-1 text-emerald-300/70">
                      Gracias por escribir. Te responderé al correo
                      proporcionado.
                    </p>
                  </div>
                </div>
              )}

              {/* Estado de error */}

              {status === "error" && (
                <div className="flex items-start gap-3 rounded-xl border border-red-400/20 bg-red-400/10 p-4 text-sm text-red-300">
                  <AlertCircle size={20} className="mt-0.5 shrink-0" />

                  <div>
                    <p className="font-medium">No se pudo enviar el mensaje</p>

                    <p className="mt-1 text-red-300/70">
                      Inténtalo nuevamente. Si el problema continúa, puedes
                      escribir directamente al correo de BCodex.
                    </p>
                  </div>
                </div>
              )}

              {/* Privacidad */}

              <p className="text-xs leading-5 text-zinc-600">
                La información proporcionada se utilizará únicamente para
                responder a tu consulta.
              </p>

              {/* Botón */}

              <button
                type="submit"
                disabled={
                  status === "sending" || !email.trim() || !message.trim()
                }
                className="
                  flex
                  w-full
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-cyan-400
                  px-6
                  py-3.5
                  font-semibold
                  text-black
                  transition
                  hover:bg-cyan-300
                  hover:shadow-lg
                  hover:shadow-cyan-400/10
                  active:scale-[0.99]
                  disabled:cursor-not-allowed
                  disabled:opacity-50
                  disabled:hover:bg-cyan-400
                  disabled:hover:shadow-none
                "
              >
                {status === "sending" ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Enviar mensaje
                  </>
                )}
              </button>
            </form>
          </section>

          {/* Información lateral */}

          <aside className="space-y-4">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
              <h2 className="text-lg font-semibold text-white">
                ¿En qué puedo ayudarte?
              </h2>

              <div className="mt-5 space-y-4">
                <div className="flex gap-3">
                  <div className="rounded-lg bg-cyan-400/10 p-2 text-cyan-400">
                    <HelpCircle size={18} />
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-white">
                      Preguntas
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-zinc-500">
                      Dudas sobre proyectos o tecnologías.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="rounded-lg bg-cyan-400/10 p-2 text-cyan-400">
                    <Lightbulb size={18} />
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-white">
                      Sugerencias
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-zinc-500">
                      Ideas para mejorar o ampliar BCodeX.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="rounded-lg bg-cyan-400/10 p-2 text-cyan-400">
                    <Bug size={18} />
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-white">
                      Reportar un problema
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-zinc-500">
                      Si alguna animación o función no funciona correctamente.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Correo directo */}

            <div className="rounded-3xl border border-cyan-500/20 bg-cyan-500/5 p-6">
              <Mail size={22} className="text-cyan-400" />

              <h2 className="mt-4 font-semibold text-white">
                También puedes escribir directamente
              </h2>

              <p className="mt-2 text-sm leading-6 text-zinc-500">
                Si prefieres utilizar tu propio cliente de correo, puedes
                escribirme directamente.
              </p>

              <a
                href="mailto:bcodex77@gmail.com"
                className="mt-4 block break-all text-sm font-medium text-cyan-400 transition hover:text-cyan-300"
              >
                bcodex77@gmail.com
              </a>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
