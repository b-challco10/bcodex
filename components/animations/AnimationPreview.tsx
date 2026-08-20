"use client";

import { Play } from "lucide-react";
import { useState } from "react";

interface Props {
  src: string;
}

export default function AnimationPreview({ src }: Props) {
  const [play, setPlay] = useState(false);

  return (
    <div className="relative h-full w-full bg-black">
      {play ? (
        <iframe src={src} className="h-full w-full" loading="lazy" />
      ) : (
        <button
          onClick={() => setPlay(true)}
          className="
          flex
          h-full
          w-full
          items-center
          justify-center
          text-white
          "
        >
          <div
            className="
            flex
            items-center
            gap-2
            rounded-full
            bg-white/10
            px-5
            py-3
            backdrop-blur
            "
          >
            <Play size={20} />
            Ejecutar preview
          </div>
        </button>
      )}
    </div>
  );
}
