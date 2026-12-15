"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { CATALOG, rows } from "@/lib/catalog";

export default function MobileHome() {
  const router = useRouter();
  const sections = useMemo(() => rows(), []);
  const hero = CATALOG[0];
  const [tab, setTab] = useState(0);

  return (
    <div className="root">
      <header className="top">
        <span className="brand">MINESHAFT</span>
        <Link href="/pc" className="sw">PC</Link>
      </header>
      <section className="hero" style={{ backgroundImage: `linear-gradient(to top,#141414 0%,transparent 50%),url(${hero.backdrop})` }}>
        <div className="hc">
          <h1>{hero.title}</h1>
          <p className="meta"><span className="match">98% match</span> · {hero.year} · {hero.rating}</p>
          <div className="acts">
            <button type="button" className="play" onClick={() => router.push(`/watch/${hero.id}?from=mobile`)}>▶ Lecture</button>
            <button type="button" className="list">+ Ma liste</button>
          </div>
        </div>
      </section>
      <main className="main">
        {sections.map((row) => (
          <section key={row.title} className="row">
            <h2>{row.title}</h2>
            <div className="track">
              {row.items.map((m) => (
                <button type="button" key={row.title + m.id} className="card" onClick={() => router.push(`/watch/${m.id}?from=mobile`)}>
                  <img src={m.poster} alt={m.title} loading="lazy" />
                </button>
              ))}
            </div>
          </section>
        ))}
      </main>
      <nav className="bottom">
        {["Accueil", "Jeux", "Nouveautés", "Ma liste", "Profil"].map((l, i) => (
          <button type="button" key={l} className={tab === i ? "on" : ""} onClick={() => setTab(i)}>
            <span className="dot" />
            {l}
          </button>
        ))}
      </nav>
      <style jsx>{`
        .root { min-height: 100vh; background: #141414; color: #fff; font-family: "Netflix Sans","Helvetica Neue",sans-serif; padding-bottom: 72px; }
        .top { position: sticky; top: 0; z-index: 10; display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; background: rgba(20,20,20,.92); backdrop-filter: blur(8px); }
        .brand { color: #E50914; font-weight: 900; font-size: 20px; }
        .sw { color: #808080; font-size: 12px; text-decoration: none; }
        .hero { min-height: 58vh; background-size: cover; background-position: center top; display: flex; align-items: flex-end; padding: 16px; }
        .hc { width: 100%; }
        h1 { font-size: 28px; font-weight: 800; margin-bottom: 8px; text-shadow: 0 2px 8px #000; }
        .meta { font-size: 13px; color: #e5e5e5; margin-bottom: 14px; }
        .match { color: #46D369; font-weight: 700; }
        .acts { display: flex; gap: 10px; }
        .play, .list { flex: 1; border: 0; border-radius: 6px; padding: 12px; font-weight: 700; font-size: 15px; }
        .play { background: #fff; color: #000; }
        .list { background: rgba(109,109,110,.7); color: #fff; }
        .main { padding: 8px 0 24px; }
        .row { margin-bottom: 18px; }
        h2 { font-size: 16px; padding: 0 16px; margin-bottom: 8px; color: #e5e5e5; }
        .track { display: flex; gap: 8px; overflow-x: auto; padding: 0 16px 4px; scroll-snap-type: x mandatory; -webkit-overflow-scrolling: touch; }
        .track::-webkit-scrollbar { display: none; }
        .card { flex: 0 0 110px; border: 0; background: none; padding: 0; scroll-snap-align: start; }
        .card img { width: 110px; aspect-ratio: 2/3; object-fit: cover; border-radius: 6px; display: block; background: #222; }
        .bottom { position: fixed; bottom: 0; left: 0; right: 0; height: 64px; background: #141414; border-top: 1px solid #222; display: flex; z-index: 20; padding-bottom: env(safe-area-inset-bottom); }
        .bottom button { flex: 1; border: 0; background: none; color: #808080; font-size: 10px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; }
        .bottom button.on { color: #fff; }
        .dot { width: 22px; height: 3px; border-radius: 2px; background: transparent; }
        .bottom button.on .dot { background: #E50914; }
      `}</style>
    </div>
  );
}
