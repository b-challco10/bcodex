import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export default function PrivacidadPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <div className="mx-auto max-w-4xl">
        {/* Volver */}

        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-zinc-400 transition hover:text-white"
        >
          <ArrowLeft size={18} />
          Volver al inicio
        </Link>

        {/* Encabezado */}

        <header className="mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
            <ShieldCheck size={17} />
            Privacidad
          </div>

          <h1 className="mt-6 text-4xl font-black text-white md:text-5xl">
            Política de privacidad
          </h1>

          <p className="mt-5 leading-8 text-zinc-400">
            En BCodex nos preocupamos por la privacidad de las personas que
            visitan el sitio. Esta página explica qué información puede
            proporcionarse al utilizar BCodex y cómo se utiliza.
          </p>

          <p className="mt-4 text-sm text-zinc-500">
            Última actualización: 18 de agosto de 2026
          </p>
        </header>

        {/* Contenido */}

        <div className="space-y-12">
          {/* 1 */}

          <section>
            <h2 className="text-2xl font-bold text-white">
              1. Información que recopilamos
            </h2>

            <p className="mt-5 leading-8 text-zinc-400">
              BCodex está diseñado principalmente como un sitio informativo y un
              espacio para mostrar proyectos y experimentos de desarrollo web.
              La navegación por las páginas y la visualización de las
              animaciones no requieren que el visitante cree una cuenta.
            </p>

            <p className="mt-4 leading-8 text-zinc-400">
              Cuando una persona decide utilizar el formulario de contacto,
              puede proporcionar voluntariamente su dirección de correo
              electrónico y el contenido del mensaje que desea enviar.
            </p>
          </section>

          {/* 2 */}

          <section>
            <h2 className="text-2xl font-bold text-white">
              2. Uso de la información
            </h2>

            <p className="mt-5 leading-8 text-zinc-400">
              La información proporcionada mediante el formulario de contacto se
              utiliza para responder consultas, recibir sugerencias, atender
              reportes de problemas y mantener una comunicación relacionada con
              BCodex.
            </p>

            <p className="mt-4 leading-8 text-zinc-400">
              No solicitamos información personal que no sea necesaria para
              atender una consulta.
            </p>
          </section>

          {/* 3 */}

          <section>
            <h2 className="text-2xl font-bold text-white">
              3. Formulario de contacto
            </h2>

            <p className="mt-5 leading-8 text-zinc-400">
              Si decides enviar un mensaje desde la página de contacto,
              necesitaremos una dirección de correo electrónico para poder
              responderte. El mensaje enviado también puede conservarse como
              parte de la comunicación relacionada con tu consulta.
            </p>

            <p className="mt-4 leading-8 text-zinc-400">
              La información enviada mediante este formulario no se utiliza para
              crear perfiles personales ni para vender información a terceros.
            </p>
          </section>

          {/* 4 */}

          <section>
            <h2 className="text-2xl font-bold text-white">
              4. Servicios de terceros
            </h2>

            <p className="mt-5 leading-8 text-zinc-400">
              BCodex puede utilizar servicios de terceros necesarios para el
              funcionamiento del sitio, como servicios de alojamiento, análisis
              o envío de mensajes.
            </p>

            <p className="mt-4 leading-8 text-zinc-400">
              Estos servicios pueden procesar determinada información técnica de
              acuerdo con sus propias políticas de privacidad y condiciones de
              servicio.
            </p>
          </section>

          {/* 5 */}

          <section>
            <h2 className="text-2xl font-bold text-white">
              5. Datos técnicos y navegación
            </h2>

            <p className="mt-5 leading-8 text-zinc-400">
              Al visitar un sitio web pueden generarse determinados datos
              técnicos relacionados con la navegación, como información del
              navegador, dispositivo, dirección IP, páginas visitadas o
              información necesaria para garantizar el funcionamiento y la
              seguridad del sitio.
            </p>

            <p className="mt-4 leading-8 text-zinc-400">
              La recopilación concreta de estos datos depende de los servicios
              utilizados por BCodex y de su configuración.
            </p>
          </section>

          {/* 6 */}

          <section>
            <h2 className="text-2xl font-bold text-white">6. Cookies</h2>

            <p className="mt-5 leading-8 text-zinc-400">
              BCodex puede utilizar cookies o tecnologías similares para
              determinadas funciones del sitio, recordar preferencias, analizar
              el uso de las páginas o mostrar contenido publicitario cuando
              corresponda.
            </p>

            <p className="mt-4 leading-8 text-zinc-400">
              Puedes consultar información más específica sobre este tema en
              nuestra{" "}
              <Link
                href="/cookies"
                className="text-cyan-400 underline underline-offset-4 transition hover:text-cyan-300"
              >
                Política de cookies
              </Link>
              .
            </p>
          </section>

          {/* 7 */}

          <section>
            <h2 className="text-2xl font-bold text-white">7. Publicidad</h2>

            <p className="mt-5 leading-8 text-zinc-400">
              BCodex puede incorporar servicios publicitarios de terceros en
              determinadas páginas. Estos servicios pueden utilizar cookies u
              otras tecnologías para mostrar anuncios y medir su rendimiento.
            </p>

            <p className="mt-4 leading-8 text-zinc-400">
              La información relacionada con publicidad y personalización de
              anuncios está sujeta también a las políticas de privacidad de los
              proveedores correspondientes.
            </p>
          </section>

          {/* 8 */}

          <section>
            <h2 className="text-2xl font-bold text-white">
              8. Protección de la información
            </h2>

            <p className="mt-5 leading-8 text-zinc-400">
              Procuramos aplicar medidas razonables para proteger la información
              proporcionada a través de BCodex y evitar accesos, modificaciones
              o usos no autorizados.
            </p>

            <p className="mt-4 leading-8 text-zinc-400">
              Sin embargo, ningún sistema conectado a Internet puede garantizar
              una seguridad absoluta.
            </p>
          </section>

          {/* 9 */}

          <section>
            <h2 className="text-2xl font-bold text-white">
              9. Enlaces externos
            </h2>

            <p className="mt-5 leading-8 text-zinc-400">
              BCodex puede contener enlaces hacia sitios web, herramientas o
              servicios externos. Cuando accedas a uno de estos sitios, pasarás
              a estar sujeto a sus propias políticas de privacidad y
              condiciones.
            </p>
          </section>

          {/* 10 */}

          <section>
            <h2 className="text-2xl font-bold text-white">
              10. Cambios en esta política
            </h2>

            <p className="mt-5 leading-8 text-zinc-400">
              Esta política de privacidad puede actualizarse cuando sea
              necesario para reflejar cambios en BCodex, en los servicios
              utilizados o en los requisitos legales aplicables.
            </p>

            <p className="mt-4 leading-8 text-zinc-400">
              Cuando se realicen cambios importantes, se actualizará la fecha
              indicada al comienzo de esta página.
            </p>
          </section>

          {/* 11 */}

          <section>
            <h2 className="text-2xl font-bold text-white">11. Contacto</h2>

            <p className="mt-5 leading-8 text-zinc-400">
              Si tienes alguna pregunta relacionada con esta política de
              privacidad o sobre el tratamiento de la información en BCodex,
              puedes comunicarte mediante la página de{" "}
              <Link
                href="/contacto"
                className="text-cyan-400 underline underline-offset-4 transition hover:text-cyan-300"
              >
                contacto
              </Link>
              .
            </p>
          </section>
        </div>

        {/* Nota final */}

        <section className="mt-16 rounded-3xl border border-cyan-500/20 bg-cyan-500/5 p-6 md:p-8">
          <h2 className="text-lg font-semibold text-white">
            Sobre esta política
          </h2>

          <p className="mt-3 leading-7 text-zinc-400">
            Esta página describe de manera general las prácticas de privacidad
            de BCodex. La información puede actualizarse a medida que se
            incorporen nuevas funciones o servicios al sitio.
          </p>
        </section>
      </div>
    </main>
  );
}
