"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CATALOG, rows, type Media } from "@/lib/catalog";

type Focus = { row: number; col: number };

export default function HomePage() {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const sections = useMemo(() => rows(), []);
  const hero = CATALOG[0];
  const [focus, setFocus] = useState<Focus>({ row: 0, col: 0 });
  const cardRefs = useRef<(HTMLElement | null)[][]>([]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const maxCol = useCallback(
    (row: number) => (row < 0 ? 1 : Math.max(0, (sections[row]?.items.length ?? 1) - 1)),
    [sections]
  );

  useEffect(() => {
    if (focus.row < 0) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = cardRefs.current[focus.row]?.[focus.col];
    el?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, [focus]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const key = e.key;
      if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Enter", " "].includes(key)) return;
      e.preventDefault();
      setFocus((f) => {
        let { row, col } = f;
        if (key === "ArrowRight") col = Math.min(col + 1, maxCol(row));
        else if (key === "ArrowLeft") col = Math.max(col - 1, 0);
        else if (key === "ArrowDown") {
          if (row < 0) { row = 0; col = 0; }
          else if (row < sections.length - 1) { row += 1; col = Math.min(col, maxCol(row)); }
        } else if (key === "ArrowUp") {
          if (row === 0) { row = -1; col = 0; }
          else if (row > 0) { row -= 1; col = Math.min(col, maxCol(row)); }
        } else if (key === "Enter" || key === " ") {
          if (row < 0) { if (col === 0) router.push(`/watch/${hero.id}`); }
          else {
            const item = sections[row]?.items[col];
            if (item) router.push(`/watch/${item.id}`);
          }
        }
        return { row, col };
      });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [hero.id, maxCol, router, sections]);

  const focusedMedia = focus.row >= 0 ? sections[focus.row]?.items[focus.col] : hero;
  const show = focusedMedia || hero;

  return (
    <div className="home">
      <header className={scrolled || focus.row >= 0 ? "nav solid" : "nav"}>
        <div className="nav-left">
          <Link href="/" className="brand">MINESHAFT</Link>
          <nav className="menu">
            <span className="menu-item active">Accueil</span>
            <span className="menu-item">Séries</span>
            <span className="menu-item">Films</span>
            <span className="menu-item">Nouveautés les plus regardées</span>
            <span className="menu-item">Ma liste</span>
          </nav>
        </div>
        <div className="nav-right">
          <span className="nav-label">Jeunesse</span>
          <span className="avatar">M</span>
        </div>
      </header>

      <section
        className="hero"
        style={{
          backgroundImage: `linear-gradient(to top, #141414 10%, transparent 45%), linear-gradient(77deg, rgba(0,0,0,.85) 0%, transparent 55%), url(${show.backdrop})`,
        }}
      >
        <div className="hero-content">
          <p className="tag"><span className="ms">MS</span> ORIGINAL</p>
          <h1>{show.title}</h1>
          <p className="meta">
            <span className="match">98 % de match</span>
            <span>{show.year}</span>
            <span className="badge">{show.rating}</span>
            <span className="badge">HD</span>
          </p>
          <p className="desc">{show.overview}</p>
          <div className="actions">
            <button
              type="button"
              className={focus.row === -1 && focus.col === 0 ? "btn play focused" : "btn play"}
              onClick={() => router.push(`/watch/${hero.id}`)}
              onMouseEnter={() => setFocus({ row: -1, col: 0 })}
            >
              ▶ Lecture
            </button>
            <button
              type="button"
              className={focus.row === -1 && focus.col === 1 ? "btn info focused" : "btn info"}
              onMouseEnter={() => setFocus({ row: -1, col: 1 })}
            >
              ⓘ Infos
            </button>
          </div>
        </div>
      </section>

      <main className="rows">
        {sections.map((row, ri) => (
          <section className="row" key={row.title}>
            <h2>{row.title}</h2>
            <div className="track">
              {row.items.map((m, ci) => {
                const isFocused = focus.row === ri && focus.col === ci;
                return (
                  <button
                    type="button"
                    key={`${row.title}-${m.id}-${ci}`}
                    className={isFocused ? "card focused" : "card"}
                    ref={(el) => {
                      if (!cardRefs.current[ri]) cardRefs.current[ri] = [];
                      cardRefs.current[ri][ci] = el;
                    }}
                    onMouseEnter={() => setFocus({ row: ri, col: ci })}
                    onClick={() => router.push(`/watch/${m.id}`)}
                  >
                    <div className="poster-wrap">
                      <img src={m.poster} alt={m.title} loading="lazy" draggable={false} />
                      <div className="card-shade" />
                    </div>
                    {isFocused && (
                      <div className="card-meta">
                        <span className="card-title">{m.title}</span>
                        <span className="card-sub">{m.year} · {m.rating}</span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </main>

      <footer className="footer">
        <p className="hint-tv">Télécommande : ← → ↑ ↓ · OK / Entrée pour lire</p>
        <p className="copy">© 2026 MineShaft, Inc.</p>
      </footer>

      <style jsx>{`
        .home { min-height: 100vh; background: #141414; padding-bottom: 40px; }
        .nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 4%; height: 68px;
          background: linear-gradient(180deg, rgba(0,0,0,0.7) 10%, transparent);
          transition: background 0.4s ease;
        }
        .nav.solid { background: #141414; }
        .nav-left { display: flex; align-items: center; gap: 28px; }
        .brand { color: #e50914; font-weight: 900; font-size: 1.6rem; letter-spacing: 0.5px; text-decoration: none; }
        .menu { display: flex; gap: 18px; font-size: 14px; color: #e5e5e5; }
        .menu-item.active { font-weight: 700; color: #fff; }
        .nav-right { display: flex; align-items: center; gap: 18px; }
        .nav-label { font-size: 14px; }
        .avatar {
          width: 32px; height: 32px; border-radius: 4px; background: #e50914;
          display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 14px;
        }
        .hero {
          position: relative; height: 75vh; min-height: 480px; max-height: 820px;
          background-size: cover; background-position: center 20%;
          display: flex; align-items: flex-end; padding: 0 4% 18%;
          transition: background-image 0.45s ease;
        }
        .hero-content { position: relative; z-index: 2; max-width: 40%; min-width: 300px; }
        .tag { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; font-size: 14px; font-weight: 700; letter-spacing: 2px; }
        .ms { background: #e50914; padding: 2px 5px; border-radius: 2px; font-size: 11px; letter-spacing: 0; }
        h1 {
          font-size: clamp(2rem, 5vw, 3.6rem); font-weight: 800; line-height: 1.1; margin-bottom: 14px;
          text-shadow: 2px 2px 12px rgba(0,0,0,0.75);
        }
        .meta { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; font-size: 15px; margin-bottom: 14px; }
        .match { color: #46d369; font-weight: 700; }
        .badge { border: 1px solid hsla(0,0%,100%,0.4); padding: 0 5px; font-size: 12px; line-height: 1.5; }
        .desc {
          font-size: max(14px, 1.1vw); line-height: 1.4; margin-bottom: 20px;
          display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;
          text-shadow: 1px 1px 4px rgba(0,0,0,0.85);
        }
        .actions { display: flex; gap: 12px; }
        .btn {
          border: none; border-radius: 4px; padding: 0.6rem 1.6rem; font-size: 1.05rem; font-weight: 700;
          cursor: pointer; display: inline-flex; align-items: center; gap: 10px;
          transition: transform 0.15s ease, background 0.15s ease, box-shadow 0.15s ease;
        }
        .btn.play { background: #fff; color: #000; }
        .btn.info { background: rgba(109,109,110,0.7); color: #fff; }
        .btn.focused {
          transform: scale(1.06);
          box-shadow: 0 0 0 3px #fff, 0 0 0 5px rgba(255,255,255,0.25);
        }
        .rows { margin-top: -100px; position: relative; z-index: 5; padding-bottom: 32px; }
        .row { padding: 0 4%; margin-bottom: 2.8vw; }
        .row h2 { font-size: max(16px, 1.3vw); font-weight: 700; color: #e5e5e5; margin-bottom: 0.6vw; }
        .track {
          display: flex; gap: 0.35vw; overflow-x: auto; overflow-y: visible;
          padding: 18px 4px 28px; scroll-behavior: smooth; scroll-snap-type: x mandatory;
        }
        .track::-webkit-scrollbar { display: none; }
        .card {
          flex: 0 0 auto; width: 14.5vw; min-width: 130px; max-width: 220px;
          background: transparent; border: none; padding: 0; cursor: pointer; color: #fff;
          position: relative; scroll-snap-align: center;
          transform: scale(1) translateZ(0);
          transition: transform 0.25s cubic-bezier(0.33, 1, 0.68, 1);
          z-index: 1; transform-origin: center center;
        }
        .poster-wrap {
          position: relative; border-radius: 4px; overflow: hidden;
          box-shadow: 0 2px 8px rgba(0,0,0,0.45); background: #222;
        }
        .card img {
          width: 100%; aspect-ratio: 2/3; object-fit: cover; display: block; border-radius: 4px;
          pointer-events: none;
        }
        .card-shade {
          position: absolute; inset: 0; border-radius: 4px;
          box-shadow: inset 0 0 0 0 transparent;
          transition: box-shadow 0.2s ease; pointer-events: none;
        }
        .card.focused {
          transform: scale(1.18) translateZ(0);
          z-index: 20;
          transition: transform 0.28s cubic-bezier(0.33, 1, 0.68, 1);
        }
        .card.focused .poster-wrap { box-shadow: 0 8px 28px rgba(0,0,0,0.65); }
        .card.focused .card-shade {
          box-shadow: inset 0 0 0 3px #ffffff, inset 0 0 0 5px rgba(0,0,0,0.35);
        }
        .card-meta {
          position: absolute; left: 0; right: 0; bottom: -42px; padding: 6px 2px 0; text-align: left;
        }
        .card-title {
          display: block; font-size: 13px; font-weight: 700;
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        }
        .card-sub { display: block; font-size: 11px; color: #a3a3a3; margin-top: 2px; }
        .footer { padding: 48px 4% 80px; color: #808080; font-size: 13px; }
        .hint-tv { color: #a3a3a3; margin-bottom: 16px; }
        .copy { margin-top: 8px; }
        @media (max-width: 900px) {
          .menu { display: none; }
          .hero-content { max-width: 92%; }
          .card { width: 28vw; min-width: 110px; }
          .card.focused { transform: scale(1.1); }
        }
      `}</style>
    </div>
  );
}
