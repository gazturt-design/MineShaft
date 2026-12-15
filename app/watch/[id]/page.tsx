"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { getMedia, peachifySrc } from "@/lib/catalog";

export default function WatchPage() {
  const params = useParams();
  const id = Number(params?.id);
  const media = getMedia(id);

  if (!media) {
    return (
      <div className="missing">
        <p>Contenu introuvable.</p>
        <Link href="/">← Retour</Link>
        <style jsx>{`
          .missing {
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 16px;
            background: #141414;
            color: #fff;
          }
          a { color: #e50914; }
        `}</style>
      </div>
    );
  }

  const src = peachifySrc(media);

  return (
    <div className="watch">
      <header className="top">
        <Link href="/" className="back">← Retour à l&apos;accueil</Link>
        <span className="brand">MINESHAFT</span>
        <span className="title">{media.title}</span>
      </header>

      <div className="player-wrap">
        <iframe
          key={src}
          src={src}
          title={media.title}
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          allowFullScreen
          referrerPolicy="origin"
        />
      </div>

      <section className="info">
        <h1>{media.title}</h1>
        <p className="meta">
          {media.year && <span>{media.year}</span>}
          {media.rating && <span className="badge">{media.rating}</span>}
          <span>{media.type === "tv" ? "Série" : "Film"}</span>
          <span>HD</span>
        </p>
        <p className="overview">{media.overview}</p>
        <p className="src">
          Lecteur : <a href={src} target="_blank" rel="noreferrer">Peachify</a>
        </p>
      </section>

      <style jsx>{`
        .watch { min-height: 100vh; background: #141414; color: #fff; }
        .top {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 14px 4%;
          background: #000;
        }
        .back { color: #fff; font-size: 14px; text-decoration: none; }
        .back:hover { color: #b3b3b3; }
        .brand { color: #e50914; font-weight: 900; letter-spacing: 1px; }
        .title {
          margin-left: auto;
          font-size: 14px;
          color: #b3b3b3;
          max-width: 40%;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .player-wrap {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          max-height: calc(100vh - 160px);
          background: #000;
        }
        .player-wrap iframe {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          border: 0;
        }
        .info { padding: 28px 4% 60px; max-width: 900px; }
        h1 { font-size: 28px; margin-bottom: 10px; }
        .meta {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          align-items: center;
          font-size: 14px;
          margin-bottom: 14px;
          color: #d2d2d2;
        }
        .badge { border: 1px solid #555; padding: 1px 6px; font-size: 12px; }
        .overview { font-size: 15px; line-height: 1.5; color: #e5e5e5; margin-bottom: 12px; }
        .src { font-size: 13px; color: #808080; }
        .src a { color: #e50914; }
      `}</style>
    </div>
  );
}
