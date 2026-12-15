"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
import { CATALOG, rows } from "@/lib/catalog";

export default function TabletHome() {
  const router = useRouter();
  const sections = useMemo(() => rows(), []);
  const hero = CATALOG[0];

  return (
    <div className="root">
      <header className="nav">
        <div className="left">
          <Link href="/tablet" className="brand">MINESHAFT</Link>
          <nav>
            <span className="on">Accueil</span>
            <span>Séries</span>
            <span>Films</span>
            <span>Ma liste</span>
          </nav>
        </div>
        <div className="right">
          <Link href="/mobile">Mobile</Link>
          <Link href="/pc">PC</Link>
          <Link href="/tv">TV</Link>
        </div>
      </header>
      <div className="layout">
        <aside className="side">
          <div className="hero-card" style={{ backgroundImage: `linear-gradient(to top,rgba(20,20,20,.95),transparent 55%),url(${hero.backdrop})` }}>
            <h1>{hero.title}</h1>
            <p>{hero.overview}</p>
            <button type="button" className="play" onClick={() => router.push(`/watch/${hero.id}?from=tablet`)}>▶ Lecture</button>
          </div>
        </aside>
        <main className="main">
          {sections.map((row) => (
            <section key={row.title} className="row">
              <h2>{row.title}</h2>
              <div className="grid">
                {row.items.map((m) => (
                  <button type="button" key={row.title + m.id} className="card" onClick={() => router.push(`/watch/${m.id}?from=tablet`)}>
                    <img src={m.poster} alt={m.title} loading="lazy" />
                    <span>{m.title}</span>
                  </button>
                ))}
              </div>
            </section>
          ))}
        </main>
      </div>
      <style jsx>{`
        .root { min-height: 100vh; background: #141414; color: #fff; font-family: "Netflix Sans","Helvetica Neue",sans-serif; }
        .nav { height: 60px; display: flex; align-items: center; justify-content: space-between; padding: 0 20px; border-bottom: 1px solid #222; position: sticky; top: 0; background: #141414; z-index: 10; }
        .left { display: flex; gap: 20px; align-items: center; }
        .brand { color: #E50914; font-weight: 900; font-size: 1.4rem; text-decoration: none; }
        nav { display: flex; gap: 14px; font-size: 14px; color: #b3b3b3; }
        nav .on { color: #fff; font-weight: 700; }
        .right { display: flex; gap: 12px; }
        .right a { color: #808080; font-size: 12px; text-decoration: none; }
        .layout { display: grid; grid-template-columns: 320px 1fr; min-height: calc(100vh - 60px); }
        .side { border-right: 1px solid #222; padding: 16px; position: sticky; top: 60px; height: calc(100vh - 60px); }
        .hero-card { height: 100%; border-radius: 12px; background-size: cover; background-position: center; padding: 20px; display: flex; flex-direction: column; justify-content: flex-end; }
        .hero-card h1 { font-size: 26px; margin-bottom: 10px; }
        .hero-card p { font-size: 13px; color: #ddd; line-height: 1.4; margin-bottom: 14px; display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; overflow: hidden; }
        .play { border: 0; border-radius: 6px; background: #fff; color: #000; font-weight: 700; padding: 12px; font-size: 15px; cursor: pointer; }
        .main { padding: 16px 16px 40px; overflow-y: auto; }
        .row { margin-bottom: 28px; }
        h2 { font-size: 17px; color: #e5e5e5; margin-bottom: 12px; }
        .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 12px; }
        .card { border: 0; background: none; padding: 0; text-align: left; color: #fff; cursor: pointer; }
        .card img { width: 100%; aspect-ratio: 2/3; object-fit: cover; border-radius: 8px; background: #222; display: block; transition: transform .2s; }
        .card:hover img { transform: scale(1.04); }
        .card span { display: block; font-size: 12px; margin-top: 6px; color: #cfcfcf; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        @media (max-width: 800px) {
          .layout { grid-template-columns: 1fr; }
          .side { position: relative; top: 0; height: auto; border-right: 0; }
          .hero-card { min-height: 280px; }
        }
      `}</style>
    </div>
  );
}
