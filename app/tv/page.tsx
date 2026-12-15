"use client";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CATALOG, rows } from "@/lib/catalog";

type F = { row: number; col: number };

export default function TVHome() {
  const router = useRouter();
  const sections = useMemo(() => rows(), []);
  const hero = CATALOG[0];
  const [focus, setFocus] = useState<F>({ row: 0, col: 0 });
  const refs = useRef<(HTMLElement | null)[][]>([]);

  const maxCol = useCallback(
    (row: number) => (row < 0 ? 1 : Math.max(0, (sections[row]?.items.length ?? 1) - 1)),
    [sections]
  );

  useEffect(() => {
    if (focus.row >= 0) refs.current[focus.row]?.[focus.col]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, [focus]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Enter"," "].includes(e.key)) return;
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
          if (row < 0) { if (col === 0) router.push(`/watch/${hero.id}?from=tv`); }
          else {
            const it = sections[row]?.items[col];
            if (it) router.push(`/watch/${it.id}?from=tv`);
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
    <div className="root">
      <header className="nav">
        <span className="brand">MINESHAFT</span>
        <span className="hint">← → ↑ ↓ · OK</span>
      </header>
      <section className="hero" style={{ backgroundImage: `linear-gradient(to top,#141414 10%,transparent 45%),linear-gradient(77deg,rgba(0,0,0,.85),transparent 55%),url(${show.backdrop})` }}>
        <div className="hc">
          <p className="tag"><span className="ms">MS</span> ORIGINAL</p>
          <h1>{show.title}</h1>
          <p className="meta"><span className="match">98 % de match</span> {show.year} <span className="b">{show.rating}</span></p>
          <p className="desc">{show.overview}</p>
          <div className="acts">
            <button type="button" className={focus.row===-1&&focus.col===0?"btn play on":"btn play"} onMouseEnter={() => setFocus({row:-1,col:0})} onClick={() => router.push(`/watch/${hero.id}?from=tv`)}>▶ Lecture</button>
            <button type="button" className={focus.row===-1&&focus.col===1?"btn info on":"btn info"} onMouseEnter={() => setFocus({row:-1,col:1})}>Infos</button>
          </div>
        </div>
      </section>
      <main className="rows">
        {sections.map((row, ri) => (
          <section key={row.title} className="row">
            <h2>{row.title}</h2>
            <div className="track">
              {row.items.map((m, ci) => {
                const on = focus.row === ri && focus.col === ci;
                return (
                  <button
                    type="button"
                    key={row.title + m.id + ci}
                    className={on ? "card on" : "card"}
                    ref={(el) => { if (!refs.current[ri]) refs.current[ri]=[]; refs.current[ri][ci]=el; }}
                    onMouseEnter={() => setFocus({ row: ri, col: ci })}
                    onClick={() => router.push(`/watch/${m.id}?from=tv`)}
                  >
                    <div className="box">
                      <img src={m.poster} alt={m.title} draggable={false} />
                      <div className="ring" />
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </main>
      <style jsx>{`
        .root { min-height: 100vh; background: #141414; color: #fff; font-family: "Netflix Sans","Helvetica Neue",sans-serif; }
        .nav { position: fixed; top: 0; left: 0; right: 0; z-index: 20; height: 72px; display: flex; align-items: center; justify-content: space-between; padding: 0 4%; background: linear-gradient(180deg,rgba(0,0,0,.75),transparent); }
        .brand { color: #E50914; font-weight: 900; font-size: 1.8rem; }
        .hint { color: #a3a3a3; font-size: 14px; }
        .hero { height: 70vh; min-height: 520px; background-size: cover; background-position: center 20%; display: flex; align-items: flex-end; padding: 0 4% 12%; }
        .hc { max-width: 42%; }
        .tag { font-weight: 700; letter-spacing: .12em; margin-bottom: 12px; display: flex; gap: 8px; align-items: center; }
        .ms { background: #E50914; padding: 2px 6px; border-radius: 2px; font-size: 12px; letter-spacing: 0; }
        h1 { font-size: clamp(32px,4vw,56px); font-weight: 800; margin-bottom: 12px; }
        .meta { display: flex; gap: 12px; align-items: center; margin-bottom: 12px; font-size: 16px; }
        .match { color: #46D369; font-weight: 700; }
        .b { border: 1px solid hsla(0,0%,100%,.4); padding: 0 6px; font-size: 13px; }
        .desc { font-size: 17px; line-height: 1.4; margin-bottom: 20px; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
        .acts { display: flex; gap: 14px; }
        .btn { border: 0; border-radius: 4px; padding: 14px 32px; font-size: 18px; font-weight: 700; cursor: pointer; transition: transform .15s, box-shadow .15s; }
        .play { background: #fff; color: #000; }
        .info { background: rgba(109,109,110,.7); color: #fff; }
        .btn.on { transform: scale(1.06); box-shadow: 0 0 0 3px #fff; }
        .rows { margin-top: -80px; position: relative; z-index: 5; padding-bottom: 48px; }
        .row { padding: 0 4%; margin-bottom: 2.5vw; }
        h2 { color: #e5e5e5; font-size: max(18px,1.4vw); margin-bottom: 12px; }
        .track { display: flex; gap: .5vw; overflow-x: auto; padding: 20px 4px 32px; scroll-behavior: smooth; }
        .track::-webkit-scrollbar { display: none; }
        .card { flex: 0 0 15vw; min-width: 140px; max-width: 240px; border: 0; background: none; padding: 0; cursor: pointer; transition: transform .28s cubic-bezier(.5,0,.1,1); transform-origin: center; }
        .box { position: relative; border-radius: 4px; overflow: hidden; background: #222; }
        .box img { width: 100%; aspect-ratio: 2/3; object-fit: cover; display: block; }
        .ring { position: absolute; inset: 0; box-shadow: inset 0 0 0 0 transparent; transition: box-shadow .15s; border-radius: 4px; }
        .card.on { transform: scale(1.22); z-index: 20; }
        .card.on .ring { box-shadow: inset 0 0 0 3px #fff; }
      `}</style>
    </div>
  );
}
