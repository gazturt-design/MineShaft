"use client";

import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { useMemo, useState, useEffect } from "react";
import { getMedia, playerSources } from "@/lib/catalog";

export default function WatchPage() {
  const params = useParams();
  const search = useSearchParams();
  const id = Number(params?.id);
  const from = search.get("from") || "pc";
  const media = getMedia(id);
  const sources = useMemo(() => (media ? playerSources(media) : []), [media]);
  const [srcIdx, setSrcIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const back =
    from === "mobile" || from === "tablet" || from === "tv" || from === "pc"
      ? `/${from}`
      : "/pc";

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(t);
  }, [srcIdx]);

  if (!media) {
    return (
      <div className="miss">
        <p>Contenu introuvable.</p>
        <Link href="/">Accueil</Link>
        <style jsx>{`.miss{min-height:100vh;display:grid;place-items:center;background:#141414;color:#fff;gap:12px}a{color:#E50914}`}</style>
      </div>
    );
  }

  const current = sources[srcIdx] || sources[0];

  return (
    <div className="watch">
      <header className="top">
        <Link href={back} className="back">← Retour</Link>
        <span className="brand">MINESHAFT</span>
        <span className="title">{media.title}</span>
      </header>

      <div className="player">
        {loading && <div className="loader">Chargement du lecteur…</div>}
        <iframe
          key={current.url}
          src={current.url}
          title={media.title}
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          allowFullScreen
          referrerPolicy="no-referrer"
          onLoad={() => setLoading(false)}
        />
      </div>

      <section className="panel">
        <div className="info">
          <h1>{media.title}</h1>
          <p className="meta">
            {media.year && <span>{media.year}</span>}
            {media.rating && <span className="b">{media.rating}</span>}
            <span>{media.type === "tv" ? "Série" : "Film"}</span>
          </p>
          <p className="ov">{media.overview}</p>
        </div>
        <div className="servers">
          <p className="lab">Lecteur (change si ça charge pas)</p>
          <div className="btns">
            {sources.map((s, i) => (
              <button key={s.id} type="button" className={i === srcIdx ? "on" : ""} onClick={() => setSrcIdx(i)}>
                {s.label}
              </button>
            ))}
          </div>
          <p className="tip">VidSrc · VidSrc.to · VidLink · Embed.su · VidBinge</p>
        </div>
      </section>

      <style jsx>{`
        .watch { min-height: 100vh; background: #141414; color: #fff; font-family: "Netflix Sans", "Helvetica Neue", sans-serif; }
        .top { display: flex; align-items: center; gap: 16px; padding: 12px 4%; background: #000; }
        .back { color: #fff; text-decoration: none; font-size: 14px; padding: 6px 10px; border-radius: 4px; transition: background 0.2s ease; }
        .back:active { background: #333; }
        .brand { color: #e50914; font-weight: 900; }
        .title { margin-left: auto; color: #b3b3b3; font-size: 13px; max-width: 45%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .player { position: relative; width: 100%; aspect-ratio: 16/9; max-height: calc(100vh - 200px); background: #000; }
        .player iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
        .loader { position: absolute; inset: 0; z-index: 2; display: grid; place-items: center; background: #000; color: #a3a3a3; font-size: 14px; }
        .panel { display: grid; grid-template-columns: 1.4fr 1fr; gap: 24px; padding: 24px 4% 48px; max-width: 1200px; }
        h1 { font-size: 26px; margin-bottom: 8px; }
        .meta { display: flex; gap: 10px; align-items: center; color: #d2d2d2; font-size: 14px; margin-bottom: 10px; }
        .b { border: 1px solid #555; padding: 0 6px; font-size: 12px; }
        .ov { color: #e5e5e5; line-height: 1.5; font-size: 15px; }
        .lab { font-size: 13px; color: #a3a3a3; margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.06em; }
        .btns { display: flex; flex-wrap: wrap; gap: 8px; }
        .btns button {
          border: 1px solid #333; background: #1a1a1a; color: #e5e5e5; border-radius: 6px;
          padding: 10px 14px; font-weight: 600; cursor: pointer; font-size: 13px;
          transition: transform 0.18s cubic-bezier(0.33, 1, 0.68, 1), border-color 0.18s ease, background 0.18s ease;
        }
        .btns button:active { transform: scale(0.96); }
        .btns button.on { border-color: #e50914; color: #fff; background: #2a1010; }
        .tip { margin-top: 12px; font-size: 12px; color: #808080; }
        @media (max-width: 800px) { .panel { grid-template-columns: 1fr; } .player { max-height: none; } }
      `}</style>
    </div>
  );
}
