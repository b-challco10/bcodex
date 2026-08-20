"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  src: string;
}

export default function AnimationViewer({ src }: Props) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(600);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // Recibir altura del iframe desde el contenido
      if (event.data && event.data.type === "resize") {
        setHeight(event.data.height);
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl">
      <iframe
        ref={iframeRef}
        src={src}
        title="Vista previa de la animación"
        className="block w-full border-0"
        style={{ height: `${height}px` }}
        loading="eager"
        allow="autoplay"
      />
    </div>
  );
}