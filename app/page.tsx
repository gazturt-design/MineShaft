"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CATALOG, rows } from "@/lib/catalog";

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
    cardRefs.current[focus.row]?.[focus.col]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  }, [focus]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Enter", " "].includes(e.key)) return;
      e.preventDefault();
      setFocus((f) => {
        let { row, col } = f;
        if (e.key === "ArrowRight") col = Math.min(col + 1, maxCol(row));
        else if (e.key === "ArrowLeft") col = Math.max(col - 1, 0);
        else if (e.key === "ArrowDown") {
          if (row < 0) { row = 0; col = 0; }
          else if (row < sections.length - 1) { row += 1; col = Math.min(col, maxCol(row)); }
        } else if (e.key === "ArrowUp") {
          if (row === 0) { row = -1; col = 0; }
          else if (row > 0) { row -= 1; col = Math.min(col, maxCol(row)); }
        } else if (e.key === "Enter" || e.key === " ") {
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

  const show = (focus.row >= 0 ? sections[focus.row]?.items[focus.col] : null) || hero;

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
            <span className="menu-item">Explorer par langue</span>
          </nav>
        </div>
        <div className="nav-right">
          <span className="nav-label">Jeunesse</span>
          <div className="avatar">M</div>
        </div>
      </header>

      <section
        className="hero"
        style={{
          backgroundImage: `linear-gradient(to top, #141414 8%, transparent 40%), linear-gradient(77deg, rgba(0,0,0,.8) 0, transparent 55%), url(${show.backdrop})`,
        }}
      >
        <div className="hero-content">
          <p className="tag"><span className="ms">MS</span><span>ORIGINAL</span></p>
          <h1>{show.title}</h1>
          <p className="meta">
            <span className="match">98 % de match</span>
            <span>{show.year}</span>
            <span className="maturity">{show.rating}</span>
            <span className="maturity">HD</span>
          </p>
          <p className="desc">{show.overview}</p>
          <div className="actions">
            <button
              type="button"
              className={focus.row === -1 && focus.col === 0 ? "btn play focused" : "btn play"}
              onClick={() => router.push(`/watch/${hero.id}`)}
              onMouseEnter={() => setFocus({ row: -1, col: 0 })}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4l15 8-15 8V4z" /></svg>
              Lecture
            </button>
            <button
              type="button"
              className={focus.row === -1 && focus.col === 1 ? "btn info focused" : "btn info"}
              onMouseEnter={() => setFocus({ row: -1, col: 1 })}
            >
              Infos
            </button>
          </div>
        </div>
      </section>

      <main className="rows">
        {sections.map((row, ri) => (
          <section className="row" key={row.title}>
            <h2 className="row-title">{row.title}</h2>
            <div className="slider">
              <div className="slider-content">
                {row.items.map((m, ci) => {
                  const isFocused = focus.row === ri && focus.col === ci;
                  return (
                    <div
                      key={`${row.title}-${m.id}-${ci}`}
                      className={isFocused ? "title-card focused" : "title-card"}
                      ref={(el) => {
                        if (!cardRefs.current[ri]) cardRefs.current[ri] = [];
                        cardRefs.current[ri][ci] = el;
                      }}
                      onMouseEnter={() => setFocus({ row: ri, col: ci })}
                      onClick={() => router.push(`/watch/${m.id}`)}
                      role="button"
                      tabIndex={isFocused ? 0 : -1}
                    >
                      <div className="boxart">
                        <img src={m.poster} alt={m.title} draggable={false} />
                        <div className="focus-ring" aria-hidden />
                      </div>
                      {isFocused && (
                        <div className="bob-meta">
                          <span className="bob-title">{m.title}</span>
                          <span className="bob-sub">{m.year} · {m.rating}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        ))}
      </main>

      <footer className="footer">
        <p className="hint">← → ↑ ↓ télécommande · Entrée pour lire</p>
        <p className="copy">© 2026 MineShaft, Inc.</p>
      </footer>

      <style jsx>{`
        .home {
          min-height: 100vh;
          background: #141414;
          color: #fff;
          font-family: "Netflix Sans", "Helvetica Neue", "Segoe UI", Roboto, Ubuntu, sans-serif;
        }
        .nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100; height: 68px;
          display: flex; align-items: center; justify-content: space-between; padding: 0 4%;
          background-image: linear-gradient(180deg, rgba(0,0,0,0.7) 10%, transparent);
          transition: background-color 0.4s ease;
        }
        .nav.solid { background-color: #141414; background-image: none; }
        .nav-left { display: flex; align-items: center; gap: 25px; }
        .brand { color: #E50914; font-weight: 900; font-size: 1.55rem; letter-spacing: 0.5px; text-decoration: none; }
        .menu { display: flex; gap: 18px; font-size: 14px; color: #e5e5e5; }
        .menu-item.active { color: #fff; font-weight: 700; }
        .nav-right { display: flex; align-items: center; gap: 16px; }
        .nav-label { font-size: 14px; }
        .avatar {
          width: 32px; height: 32px; border-radius: 4px; background: #E50914;
          display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 14px;
        }
        .hero {
          position: relative; width: 100%; height: 56.25vw; max-height: 90vh; min-height: 480px;
          background-size: cover; background-position: center 15%;
          display: flex; align-items: center; padding: 0 4%;
        }
        .hero-content { width: 36%; min-width: 280px; margin-top: 4vw; }
        .tag {
          display: flex; align-items: center; gap: 8px;
          font-size: max(12px, 1.1vw); font-weight: 700; letter-spacing: 0.12em; margin-bottom: 1vw;
        }
        .ms { background: #E50914; padding: 2px 5px; border-radius: 2px; font-size: 0.9em; letter-spacing: 0; margin-right: 4px; }
        h1 {
          font-size: max(28px, 3.2vw); font-weight: 800; line-height: 1.15; margin-bottom: 1vw;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.45);
        }
        .meta {
          display: flex; flex-wrap: wrap; align-items: center; gap: 10px;
          font-size: max(13px, 1.1vw); margin-bottom: 1vw;
        }
        .match { color: #46D369; font-weight: 700; }
        .maturity {
          border: 1px solid hsla(0,0%,100%,0.4); padding: 0 0.4em; font-size: 0.9em; line-height: 1.4;
        }
        .desc {
          font-size: max(13px, 1.2vw); line-height: 1.4;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.45); margin-bottom: 1.2vw;
          display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;
        }
        .actions { display: flex; gap: 0.8rem; }
        .btn {
          display: inline-flex; align-items: center; justify-content: center; gap: 0.6rem;
          border: 0; border-radius: 4px; padding: 0.6rem 1.5rem 0.6rem 1.2rem;
          font-size: max(14px, 1.1vw); font-weight: 700; cursor: pointer;
          transition: transform 0.12s ease-out, background 0.12s ease-out, box-shadow 0.12s ease-out;
        }
        .btn.play { background: #fff; color: #000; }
        .btn.info { background: rgba(109,109,110,0.7); color: #fff; }
        .btn.focused {
          transform: scale(1.05);
          box-shadow: 0 0 0 2px #fff, 0 0 0 4px rgba(255,255,255,0.35);
        }
        .btn.play:hover { background: rgba(255,255,255,0.75); }
        .btn.info:hover { background: rgba(109,109,110,0.4); }
        .rows { margin-top: -8vw; position: relative; z-index: 10; padding-bottom: 3rem; }
        .row { margin-bottom: 3vw; }
        .row-title {
          color: #E5E5E5; font-size: max(15px, 1.4vw); font-weight: 700;
          margin: 0 0 0.5vw 4%; line-height: 1.3;
        }
        .slider { padding: 0 4%; }
        .slider-content {
          display: flex; gap: 0.4vw; overflow-x: auto; padding: 1.2vw 0 2.5vw;
          scroll-behavior: smooth; scroll-snap-type: x mandatory;
        }
        .slider-content::-webkit-scrollbar { display: none; }
        .title-card {
          flex: 0 0 auto; width: 16.5%; min-width: 120px; max-width: 240px;
          position: relative; cursor: pointer; scroll-snap-align: start;
          transition: transform 0.3s cubic-bezier(0.5, 0, 0.1, 1);
          transform-origin: center center; z-index: 1;
        }
        .boxart {
          position: relative; width: 100%; border-radius: 4px; background: #222;
        }
        .boxart img {
          display: block; width: 100%; aspect-ratio: 2/3; object-fit: cover;
          border-radius: 4px; pointer-events: none;
        }
        .focus-ring {
          position: absolute; inset: 0; border-radius: 4px; pointer-events: none;
          box-shadow: inset 0 0 0 0 transparent;
          transition: box-shadow 0.15s ease-out;
        }
        .title-card.focused {
          transform: scale(1.25); z-index: 30;
          transition: transform 0.3s cubic-bezier(0.5, 0, 0.1, 1);
        }
        .title-card.focused .focus-ring {
          box-shadow: inset 0 0 0 3px #ffffff;
        }
        .title-card.focused .boxart {
          box-shadow: 0 6px 20px rgba(0,0,0,0.75);
        }
        .bob-meta {
          position: absolute; left: 0; right: 0; top: 100%; padding-top: 6px; pointer-events: none;
        }
        .bob-title {
          display: block; font-size: 13px; font-weight: 700;
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        }
        .bob-sub { display: block; font-size: 11px; color: #a3a3a3; margin-top: 2px; }
        .footer { padding: 2rem 4% 4rem; color: #808080; font-size: 13px; }
        .hint { margin-bottom: 12px; color: #a3a3a3; }
        @media (max-width: 900px) {
          .menu { display: none; }
          .hero-content { width: 90%; }
          .title-card { width: 28%; }
          .title-card.focused { transform: scale(1.12); }
        }
        @media (min-width: 1400px) {
          .title-card { width: 14%; }
        }
      `}</style>
    </div>
  );
}
