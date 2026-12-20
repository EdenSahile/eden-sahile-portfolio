"use client";

import Image from "next/image";
import { PlayIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type VideoDemoProps = {
  /** La partie qui suit « v= » dans l'URL YouTube. */
  videoId: string;
  /** La capture, dans public/. Exemple : /images/agent-n8n.jpg */
  poster: string;
  title: string;
  label?: string;
};

/** L'iframe n'est insérée qu'au clic : aucun cookie tiers avant. */
export default function VideoDemo({
  videoId,
  poster,
  title,
  label = "Lire la démo",
}: VideoDemoProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Le bouton cliqué disparaît avec son focus : sans ça le clavier repart du haut du document.
  useEffect(() => {
    if (isPlaying) iframeRef.current?.focus();
  }, [isPlaying]);

  if (isPlaying) {
    return (
      <div className="aspect-video w-full bg-surface">
        <iframe
          ref={iframeRef}
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="block size-full border-0"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setIsPlaying(true)}
      aria-label={`Lire la vidéo : ${title}`}
      className="relative block aspect-video w-full overflow-hidden border border-rule bg-surface p-0"
    >
      <Image
        src={poster}
        alt=""
        fill
        sizes="(min-width: 1200px) 1120px, 100vw"
        className="object-cover"
      />

      {/* Garde le libellé lisible quelle que soit la capture. */}
      <span aria-hidden="true" className="absolute inset-0 bg-canvas/35" />

      <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
        <span className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-accent px-[26px] text-body font-semibold text-canvas">
          <PlayIcon className="size-[15px] fill-current" />
          {label}
        </span>
      </span>
    </button>
  );
}
