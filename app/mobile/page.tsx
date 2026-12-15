"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { CATALOG, rows, type Media } from "@/lib/catalog";

const CHIPS = ["Pendant les fêtes", "Séries", "Films", "Tout nouveau"];

export default function MobileHome() {
  const router = useRouter();
  const sections = useMemo(() => rows(), []);
  const hero = CATALOG[0];
  const continueWatch = useMemo(() => CATALOG.slice(0, 6), []);
  const [chip, setChip] = useState(0);
  const [tab, setTab] = useState(0);
  const [detail, setDetail] = useState<Media | null>(null);

  const open = (m: Media) => setDetail(m);
  const play = (m: Media) => router.push(`/watch/${m.id}?from=mobile`);

  return (
    <div className="root">
      <header className="top">
        <div className="top-row">
          <div className="brand-wrap">
            <span className="n">M</span>
            <span className="acc">Accueil</span>
          </div>
          <div className="top-icons">
            <span className="ico">↓</span>
            <span className="ico">🔔</span>
          </div>
        </div>
        <div className="chips">
          {CHIPS.map((c, i) => (
            <button key={c} type="button" className={chip === i ? "chip on" : "chip"} onClick={() => setChip(i)}>
              {c}
            </button>
          ))}
        </div>
      </header>

      <section className="billboard">
        <div className="bb-art" style={{ backgroundImage: `url(${hero.backdrop || hero.poster})` }}>
          <div className="bb-fade" />
          <div className="bb-body">
            <span className="bb-logo">M</span>
            <h1 className="bb-title">{hero.title}</h1>
            <p className="bb-sub">{hero.overview}</p>
            <button type="button" className="bb-play" onClick={() => play(hero)}>
              ▶ {hero.type === "tv" ? "Regarder la série" : "Lecture"}
            </button>
            <button type="button" className="bb-list">+ Ma liste</button>
          </div>
        </div>
      </section>

      <section className="row-block">
        <h2 className="row-h">Reprendre avec le profil</h2>
        <div className="cw-track">
          {continueWatch.map((m) => (
            <div key={"cw" + m.id} className="cw-card">
              <button type="button" className="cw-thumb" onClick={() => play(m)}>
                <img src={m.poster} alt={m.title} loading="lazy" />
                <span className="cw-play">▶</span>
                <span className="cw-bar"><i style={{ width: `${30 + (m.id % 50)}%` }} /></span>
              </button>
              <div className="cw-meta">
                <button type="button" className="cw-info" onClick={() => open(m)}>ⓘ</button>
                <button type="button" className="cw-more">⋮</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {sections.map((row, ri) => (
        <section key={row.title} className="row-block">
          <h2 className="row-h">{ri === 0 ? "👍 On pense que vous allez adorer…" : row.title}</h2>
          <div className="poster-track">
            {row.items.map((m, i) => (
              <button type="button" key={row.title + m.id} className="poster" onClick={() => open(m)}>
                <img src={m.poster} alt={m.title} loading="lazy" />
                {i < 2 && ri === 0 && <span className="badge top">TOP 10</span>}
                {i === 0 && ri === 1 && <span className="badge red">Nouvelle saison</span>}
                {i === 1 && ri === 1 && <span className="badge red">Ajout récent</span>}
              </button>
            ))}
          </div>
        </section>
      ))}

      <div className="pad-bottom" />

      <nav className="bottom">
        {[
          { l: "Accueil", i: "⌂" },
          { l: "Extraits", i: "▣" },
          { l: "Rechercher", i: "⌕" },
          { l: "Mon Netflix", i: "☺" },
        ].map((t, i) => (
          <button key={t.l} type="button" className={tab === i ? "bn on" : "bn"} onClick={() => setTab(i)}>
            <span className="bn-i">{t.i}</span>
            {t.l}
          </button>
        ))}
      </nav>

      {detail && (
        <div className="sheet" role="dialog">
          <div className="sheet-bg" onClick={() => setDetail(null)} />
          <div className="sheet-panel">
            <button type="button" className="sheet-x" onClick={() => setDetail(null)}>×</button>
            <div className="sheet-hero" style={{ backgroundImage: `url(${detail.backdrop || detail.poster})` }} />
            <div className="sheet-body">
              <h2>{detail.title}</h2>
              <p className="sheet-meta">
                <span>👍 {detail.year}</span>
                {detail.type === "tv" && <span>8 Saisons</span>}
                <span className="hd">HD</span>
              </p>
              <button type="button" className="sheet-play" onClick={() => play(detail)}>▶ Reprendre</button>
              <button type="button" className="sheet-dl">↓ Télécharger {detail.type === "tv" ? "S1:E1" : ""}</button>
              <p className="sheet-ep">{detail.type === "tv" ? "S1:E1 Pilote" : detail.title}</p>
              <div className="sheet-prog"><i style={{ width: "35%" }} /></div>
              <p className="sheet-desc">{detail.overview}</p>
              <div className="sheet-actions">
                <button type="button"><span>✓</span>Ma liste</button>
                <button type="button"><span>👍</span>Évalué</button>
                <button type="button"><span>↗</span>Partager</button>
                <button type="button"><span>↓</span>Télécharger</button>
              </div>
              <div className="sheet-tabs">
                <span className="on">Épisodes</span>
                <span>Titres similaires</span>
              </div>
              <button type="button" className="sheet-ep-row" onClick={() => play(detail)}>
                <span className="ep-thumb">
                  <img src={detail.poster} alt="" />
                  <span className="ep-play">▶</span>
                </span>
                <span className="ep-info">
                  <b>1. {detail.type === "tv" ? "Pilote" : "Film"}</b>
                  <small>22m</small>
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .root { min-height: 100vh; background: #141414; color: #fff; font-family: "Netflix Sans", "Helvetica Neue", Helvetica, Arial, sans-serif; padding-bottom: 70px; -webkit-font-smoothing: antialiased; }
        .top { position: sticky; top: 0; z-index: 30; background: linear-gradient(180deg, #141414 60%, transparent); padding: 8px 0 4px; }
        .top-row { display: flex; align-items: center; justify-content: space-between; padding: 4px 16px 10px; }
        .brand-wrap { display: flex; align-items: center; gap: 10px; }
        .n { width: 22px; height: 32px; background: #e50914; color: #fff; font-weight: 900; font-size: 18px; display: grid; place-items: center; border-radius: 2px; }
        .acc { font-size: 22px; font-weight: 700; }
        .top-icons { display: flex; gap: 18px; font-size: 20px; }
        .chips { display: flex; gap: 8px; padding: 0 16px 12px; overflow-x: auto; -webkit-overflow-scrolling: touch; scroll-behavior: smooth; }
        .chips::-webkit-scrollbar { display: none; }
        .chip { flex: 0 0 auto; border: 1px solid #ffffff55; background: transparent; color: #fff; border-radius: 20px; padding: 7px 14px; font-size: 13px; font-weight: 500; transition: background 0.2s ease, color 0.2s ease, transform 0.18s cubic-bezier(0.33, 1, 0.68, 1); }
        .chip.on { background: #fff; color: #000; border-color: #fff; }
        .chip:active { transform: scale(0.96); }
        .billboard { padding: 0 16px 8px; }
        .bb-art { position: relative; border-radius: 12px; overflow: hidden; min-height: 420px; background-size: cover; background-position: center top; display: flex; align-items: flex-end; transform: translateZ(0); }
        .bb-fade { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,.92) 0%, rgba(0,0,0,.35) 45%, transparent 70%); }
        .bb-body { position: relative; z-index: 1; width: 100%; padding: 20px 16px 18px; text-align: center; }
        .bb-logo { display: inline-block; background: #e50914; color: #fff; font-weight: 900; font-size: 14px; padding: 2px 6px; border-radius: 2px; margin-bottom: 8px; }
        .bb-title { font-size: 34px; font-weight: 900; letter-spacing: -0.5px; line-height: 1.05; margin-bottom: 8px; text-shadow: 0 2px 12px rgba(0,0,0,.8); }
        .bb-sub { font-size: 13px; color: #e5e5e5; line-height: 1.35; margin-bottom: 14px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
        .bb-play, .bb-list { width: 100%; border: 0; border-radius: 6px; font-weight: 700; font-size: 16px; padding: 12px; transition: transform 0.2s cubic-bezier(0.33, 1, 0.68, 1), background 0.2s ease; }
        .bb-play { background: #fff; color: #000; margin-bottom: 8px; }
        .bb-list { background: rgba(109,109,110,.7); color: #fff; }
        .bb-play:active, .bb-list:active { transform: scale(0.97); }
        .row-block { margin-top: 18px; animation: rowIn 0.45s cubic-bezier(0.33, 1, 0.68, 1) both; }
        @keyframes rowIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        .row-h { font-size: 17px; font-weight: 700; padding: 0 16px 10px; }
        .cw-track, .poster-track {
          display: flex; gap: 8px; overflow-x: auto; padding: 0 16px 4px;
          scroll-snap-type: x mandatory; -webkit-overflow-scrolling: touch;
          scroll-behavior: smooth; overscroll-behavior-x: contain;
        }
        .cw-track::-webkit-scrollbar, .poster-track::-webkit-scrollbar { display: none; }
        .cw-card { flex: 0 0 42vw; max-width: 180px; scroll-snap-align: start; }
        .cw-thumb, .poster {
          transform: translateZ(0); will-change: transform;
          transition: transform 0.28s cubic-bezier(0.33, 1, 0.68, 1), opacity 0.2s ease;
        }
        .cw-thumb:active, .poster:active { transform: scale(0.96); opacity: 0.92; }
        .cw-thumb { position: relative; width: 100%; border: 0; padding: 0; background: #222; border-radius: 6px; overflow: hidden; aspect-ratio: 16/9; }
        .cw-thumb img, .poster img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.4s cubic-bezier(0.33, 1, 0.68, 1); }
        .cw-play { position: absolute; left: 50%; top: 50%; transform: translate(-50%,-50%); width: 36px; height: 36px; border-radius: 50%; background: rgba(0,0,0,.55); border: 1.5px solid #fff; color: #fff; display: grid; place-items: center; font-size: 12px; }
        .cw-bar { position: absolute; left: 0; right: 0; bottom: 0; height: 3px; background: #555; }
        .cw-bar i { display: block; height: 100%; background: #e50914; }
        .cw-meta { display: flex; justify-content: space-between; padding: 6px 2px 0; }
        .cw-info, .cw-more { border: 0; background: none; color: #fff; font-size: 16px; opacity: .85; }
        .poster { flex: 0 0 28vw; max-width: 120px; border: 0; padding: 0; background: none; position: relative; scroll-snap-align: start; }
        .poster img { aspect-ratio: 2/3; height: auto; border-radius: 4px; background: #222; }
        .badge { position: absolute; left: 4px; bottom: 6px; font-size: 9px; font-weight: 800; padding: 2px 5px; border-radius: 2px; color: #fff; }
        .badge.top { background: #e50914; left: 0; top: 0; bottom: auto; writing-mode: vertical-rl; transform: rotate(180deg); padding: 6px 3px; font-size: 10px; border-radius: 0 0 2px 0; }
        .badge.red { background: #e50914; }
        .pad-bottom { height: 24px; }
        .bottom { position: fixed; bottom: 0; left: 0; right: 0; height: 58px; background: #141414ee; border-top: 1px solid #222; display: flex; z-index: 40; padding-bottom: env(safe-area-inset-bottom); backdrop-filter: blur(12px); }
        .bn { flex: 1; border: 0; background: none; color: #808080; font-size: 10px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; }
        .bn.on { color: #fff; }
        .bn-i { font-size: 18px; line-height: 1; }
        .sheet { position: fixed; inset: 0; z-index: 50; animation: sheetFade 0.28s cubic-bezier(0.33, 1, 0.68, 1); }
        .sheet-bg { position: absolute; inset: 0; background: rgba(0,0,0,.55); }
        .sheet-panel { position: absolute; left: 0; right: 0; bottom: 0; top: 8%; background: #181818; border-radius: 16px 16px 0 0; overflow: auto; animation: sheetUp 0.38s cubic-bezier(0.33, 1, 0.68, 1); }
        @keyframes sheetFade { from { opacity: 0; } to { opacity: 1; } }
        @keyframes sheetUp { from { transform: translateY(24px); opacity: 0.6; } to { transform: translateY(0); opacity: 1; } }
        .sheet-x { position: absolute; top: 12px; right: 12px; z-index: 2; width: 32px; height: 32px; border-radius: 50%; border: 0; background: #2a2a2a; color: #fff; font-size: 20px; }
        .sheet-hero { height: 210px; background-size: cover; background-position: center top; }
        .sheet-body { padding: 14px 16px 40px; }
        .sheet-body h2 { font-size: 24px; font-weight: 800; margin-bottom: 6px; }
        .sheet-meta { display: flex; gap: 10px; align-items: center; font-size: 13px; color: #b3b3b3; margin-bottom: 12px; }
        .hd { border: 1px solid #555; padding: 0 4px; font-size: 11px; border-radius: 2px; }
        .sheet-play { width: 100%; border: 0; border-radius: 6px; background: #fff; color: #000; font-weight: 700; font-size: 16px; padding: 12px; margin-bottom: 8px; }
        .sheet-dl { width: 100%; border: 0; border-radius: 6px; background: #2a2a2a; color: #fff; font-weight: 600; font-size: 15px; padding: 12px; margin-bottom: 12px; }
        .sheet-ep { font-size: 13px; color: #e5e5e5; margin-bottom: 6px; }
        .sheet-prog { height: 3px; background: #333; border-radius: 2px; margin-bottom: 12px; overflow: hidden; }
        .sheet-prog i { display: block; height: 100%; background: #e50914; }
        .sheet-desc { font-size: 13px; line-height: 1.45; color: #d2d2d2; margin-bottom: 16px; }
        .sheet-actions { display: flex; justify-content: space-around; margin-bottom: 18px; }
        .sheet-actions button { border: 0; background: none; color: #b3b3b3; font-size: 11px; display: flex; flex-direction: column; align-items: center; gap: 6px; }
        .sheet-actions span { font-size: 18px; color: #fff; }
        .sheet-tabs { display: flex; gap: 18px; border-bottom: 1px solid #333; margin-bottom: 12px; font-size: 14px; font-weight: 600; color: #808080; }
        .sheet-tabs .on { color: #fff; border-bottom: 3px solid #e50914; padding-bottom: 8px; }
        .sheet-ep-row { width: 100%; border: 0; background: none; color: #fff; display: flex; gap: 12px; text-align: left; padding: 8px 0; }
        .ep-thumb { position: relative; width: 120px; flex: 0 0 120px; aspect-ratio: 16/9; border-radius: 4px; overflow: hidden; background: #222; }
        .ep-thumb img { width: 100%; height: 100%; object-fit: cover; }
        .ep-play { position: absolute; inset: 0; display: grid; place-items: center; background: rgba(0,0,0,.35); font-size: 18px; }
        .ep-info { display: flex; flex-direction: column; gap: 4px; padding-top: 4px; }
        .ep-info b { font-size: 14px; }
        .ep-info small { color: #808080; font-size: 12px; }
      `}</style>
    </div>
  );
}
