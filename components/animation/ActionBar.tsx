"use client";
import { useRef, useState } from "react";
import {
  Code2,
  Copy,
  Check,
  Download,
  Share2,
  X,
  ExternalLink,
} from "lucide-react";
import JSZip from "jszip";
import { Animation } from "@/types/animation";

interface Props {
  animation: Animation;
}

type CodeTab = "html" | "css" | "js";

export default function ActionBar({ animation }: Props) {
  const [showCode, setShowCode] = useState(false);
  const [activeTab, setActiveTab] = useState<CodeTab>("html");
  const [copied, setCopied] = useState(false);
  const [code, setCode] = useState("");
  const [downloading, setDownloading] = useState(false);
  const codeSectionRef = useRef<HTMLDivElement>(null);
  const loadCode = async (tab: CodeTab) => {
    setActiveTab(tab);

    const path = animation.source[tab];

    try {
      const response = await fetch(path);

      if (!response.ok) {
        throw new Error("No se pudo cargar el código");
      }

      const text = await response.text();
      setCode(text);
    } catch {
      setCode("// No se pudo cargar este archivo.");
    }
  };

  const openCode = async () => {
    setShowCode(true);
    await loadCode("html");

    setTimeout(() => {
      codeSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };
  const copyCode = async () => {
    await navigator.clipboard.writeText(code);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  const downloadProject = async () => {
    if (downloading) return;

    setDownloading(true);

    try {
      const zip = new JSZip();

      const files = {
        "index.html": animation.source.html,
        "style.css": animation.source.css,
        "script.js": animation.source.js,
      };

      for (const [filename, path] of Object.entries(files)) {
        const response = await fetch(path);

        if (!response.ok) {
          throw new Error(`No se pudo obtener ${filename}`);
        }

        const content = await response.text();

        zip.file(filename, content);
      }

      const blob = await zip.generateAsync({
        type: "blob",
      });

      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = url;
      link.download = `${animation.slug}.zip`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      URL.revokeObjectURL(url);
    } catch (error) {
      console.error(error);
      alert("No se pudo descargar el proyecto.");
    } finally {
      setDownloading(false);
    }
  };

  const shareProject = async () => {
    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: animation.title,
          text: `Mira esta animación: ${animation.title}`,
          url,
        });

        return;
      } catch {
        // El usuario canceló el menú de compartir.
        return;
      }
    }

    try {
      await navigator.clipboard.writeText(url);

      alert("Enlace copiado al portapapeles.");
    } catch {
      alert(`Copia este enlace:\n${url}`);
    }
  };

  return (
    <>
      {/* Acciones */}
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <button
          type="button"
          onClick={() => {
            if (showCode) {
              setShowCode(false);
            } else {
              openCode();
            }
          }}
          className="
    flex items-center justify-center gap-3
    rounded-2xl
    border border-white/10
    bg-zinc-900
    px-5 py-4
    text-white
    transition
    hover:border-cyan-400
    hover:bg-zinc-800
  "
        >
          <Code2 size={20} />
          <span>{showCode ? "Ocultar código" : "Ver código"}</span>
        </button>

        <button
          type="button"
          onClick={downloadProject}
          disabled={downloading}
          className="
            flex items-center justify-center gap-3
            rounded-2xl
            border border-white/10
            bg-zinc-900
            px-5 py-4
            text-white
            transition
            hover:border-cyan-400
            hover:bg-zinc-800
            disabled:cursor-not-allowed
            disabled:opacity-50
          "
        >
          <Download size={20} />

          <span>{downloading ? "Preparando..." : "Descargar"}</span>
        </button>

        <button
          type="button"
          onClick={shareProject}
          className="
            flex items-center justify-center gap-3
            rounded-2xl
            border border-white/10
            bg-zinc-900
            px-5 py-4
            text-white
            transition
            hover:border-cyan-400
            hover:bg-zinc-800
          "
        >
          <Share2 size={20} />
          <span>Compartir</span>
        </button>
        <a
          href={animation.publicUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="
    flex items-center justify-center gap-3
    rounded-2xl
    border border-white/10
    bg-zinc-900
    px-5 py-4
    text-white
    transition
    hover:border-cyan-400
    hover:bg-zinc-800
  "
        >
          <ExternalLink size={20} />
          <span>Animación pública</span>
        </a>
      </div>

      {/* Código */}
      {showCode && (
        <div
          ref={codeSectionRef}
          className="mt-8 scroll-mt-24 overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 animate-in fade-in slide-in-from-bottom-4 duration-500"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
            <div>
              <h2 className="font-semibold text-white">Código del proyecto</h2>

              <p className="mt-1 text-xs text-zinc-500">{animation.title}</p>
            </div>

            <button
              type="button"
              onClick={() => setShowCode(false)}
              className="rounded-lg p-2 text-zinc-400 transition hover:bg-white/10 hover:text-white"
              aria-label="Cerrar código"
            >
              <X size={20} />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex overflow-x-auto border-b border-white/10">
            <CodeTabButton
              active={activeTab === "html"}
              onClick={() => loadCode("html")}
            >
              HTML
            </CodeTabButton>

            <CodeTabButton
              active={activeTab === "css"}
              onClick={() => loadCode("css")}
            >
              CSS
            </CodeTabButton>

            <CodeTabButton
              active={activeTab === "js"}
              onClick={() => loadCode("js")}
            >
              JavaScript
            </CodeTabButton>
          </div>

          {/* Código */}
          <div className="relative">
            <button
              type="button"
              onClick={copyCode}
              className="
                absolute
                right-3
                top-3
                z-10
                flex
                items-center
                gap-2
                rounded-lg
                border
                border-white/10
                bg-zinc-800
                px-3
                py-2
                text-xs
                text-white
                transition
                hover:bg-zinc-700
              "
            >
              {copied ? (
                <>
                  <Check size={15} />
                  Copiado
                </>
              ) : (
                <>
                  <Copy size={15} />
                  Copiar
                </>
              )}
            </button>

            <pre className="max-h-[600px] overflow-auto p-5 pt-16 text-xs leading-relaxed text-zinc-300 sm:text-sm">
              <code>{code}</code>
            </pre>
          </div>
        </div>
      )}
    </>
  );
}

interface CodeTabButtonProps {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

function CodeTabButton({ active, onClick, children }: CodeTabButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        shrink-0
        px-5
        py-3
        text-sm
        font-medium
        transition
        ${
          active
            ? "border-b-2 border-cyan-400 text-cyan-400"
            : "text-zinc-500 hover:text-white"
        }
      `}
    >
      {children}
    </button>
  );
}
