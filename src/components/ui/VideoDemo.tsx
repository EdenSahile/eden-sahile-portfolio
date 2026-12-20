"use client";

/**
 * VideoDemo
 * -----------------------------------------------------------------------------
 * Affiche ta propre capture d'écran. Le lecteur YouTube n'est inséré dans la
 * page qu'au moment où le visiteur clique.
 *
 * Deux conséquences :
 *  - la page reste légère, elle ne charge qu'une image ;
 *  - aucune requête n'est envoyée à YouTube avant le clic, donc aucun cookie
 *    tiers n'est déposé à l'ouverture de la page.
 *
 * Les styles sont en ligne pour que le composant fonctionne sans dépendance.
 * Ils peuvent être remplacés par des classes Tailwind sans rien changer d'autre.
 */

import { useState } from "react";

type VideoDemoProps = {
  /** Identifiant YouTube. Dans https://www.youtube.com/watch?v=AbCdEf12345,
   *  c'est la partie qui suit « v= », soit AbCdEf12345. */
  videoId: string;
  /** Ta capture, placée dans le dossier public. Exemple : /images/agent-n8n.jpg */
  poster: string;
  /** Décrit la vidéo. Sert au titre du lecteur et aux lecteurs d'écran. */
  title: string;
  /** Texte du bouton. Optionnel. */
  label?: string;
  /** Couleur d'accent du bouton. Optionnel. */
  accent?: string;
};

export function VideoDemo({
  videoId,
  poster,
  title,
  label = "Lire la démo",
  accent = "#CFF245",
}: VideoDemoProps) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <div style={{ width: "100%", aspectRatio: "16 / 9", background: "#1D1D1A" }}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          style={{ width: "100%", height: "100%", border: 0, display: "block" }}
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Lire la vidéo : ${title}`}
      style={{
        position: "relative",
        display: "block",
        width: "100%",
        aspectRatio: "16 / 9",
        padding: 0,
        border: "1px solid #2A2A27",
        background: "#1D1D1A",
        cursor: "pointer",
        overflow: "hidden",
      }}
    >
      <img
        src={poster}
        alt=""
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* Voile sombre : garantit que le libellé reste lisible quelle que soit la capture. */}
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(18, 18, 17, 0.35)",
        }}
      />

      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            minHeight: 48,
            padding: "0 26px",
            background: accent,
            color: "#121211",
            borderRadius: 999,
            fontWeight: 600,
            fontSize: 16,
          }}
        >
          <svg width="13" height="15" viewBox="0 0 13 15" fill="currentColor" aria-hidden="true">
            <path d="M12.5 7.5 0 15V0z" />
          </svg>
          {label}
        </span>
      </span>
    </button>
  );
}
