"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CATALOG, rows, type Media } from "@/lib/catalog";

export default function HomePage() {
  const [scrolled, setScrolled] = useState(false);
  const hero = CATALOG[0];
  const sections = rows();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="home">
      <header className={scrolled ? "nav solid" : "nav"}>
        <div className="nav-left">
          <Link href="/" className="brand">MINESHAFT</Link>
          <nav className="menu">
            <Link href="/">Accueil</Link>
            <a href="#series">Séries</a>
            <a href="#films">Films</a>
            <a href="#new">Nouveautés</a>
            <a href="#list">Ma liste</a>
          </nav>
        </div>
        <div className="nav-right">
          <span className="icon">⌕</span>
          <span className="icon">🔔</span>
          <span className="avatar">M</span>
        </div>
      </header>

      <section
        className="hero"
        style={{
          backgroundImage: `linear-gradient(to top, #141414 8%, transparent 40%), linear-gradient(to right, rgba(0,0,0,.75) 20%, transparent 60%), url(${hero.backdrop})`,
        }}
      >
        <div className="hero-content">
          <p className="tag"><span className="ms">MS</span> ORIGINAL</p>
          <h1>{hero.title}</h1>
          <p className="meta">
            <span className="match">98 % de match</span>
            <span>{hero.year}</span>
            <span className="badge">{hero.rating}</span>
            <span>HD</span>
          </p>
          <p className="desc">{hero.overview}</p>
          <div className="actions">
            <Link href={`/watch/${hero.id}`} className="btn play">▶ Lecture</Link>
            <button type="button" className="btn info">ℹ Infos</button>
          </div>
        </div>
      </section>

      <main className="rows">
        {sections.map((row) => (
          <Row key={row.title} title={row.title} items={row.items} />
        ))}
      </main>

      <footer className="footer">
        <p>Questions ? Contactez-nous.</p>
        <div className="cols">
          <a href="#">FAQ</a>
          <a href="#">Centre d'aide</a>
          <a href="#">Compte</a>
          <a href="#">Conditions d'utilisation</a>
          <a href="#">Confidentialité</a>
          <a href="#">Mentions légales</a>
        </div>
        <p className="copy">© 2026 MineShaft, Inc.</p>
      </footer>

      <style jsx>{`
        .home { min-height: 100vh; background: #141414; }
        .nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 50;
          display: flex; align-items: center; justify-content: space-between;
          padding: 16px 4%;
          background: linear-gradient(to bottom, rgba(0,0,0,0.7), transparent);
          transition: background 0.3s;
        }
        .nav.solid { background: #141414; }
        .nav-left { display: flex; align-items: center; gap: 28px; }
        .brand { color: #e50914; font-weight: 900; font-size: 26px; letter-spacing: 1px; text-decoration: none; }
        .menu { display: flex; gap: 18px; font-size: 14px; color: #e5e5e5; }
        .menu a:hover { color: #b3b3b3; }
        .nav-right { display: flex; align-items: center; gap: 18px; }
        .icon { font-size: 18px; cursor: pointer; }
        .avatar {
          width: 32px; height: 32px; border-radius: 4px; background: #e50914;
          display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 14px;
        }
        .hero {
          position: relative; height: 88vh; min-height: 520px;
          background-size: cover; background-position: center top;
          display: flex; align-items: flex-end; padding: 0 4% 12%;
        }
        .hero-content { max-width: 42%; }
        .tag { font-size: 14px; font-weight: 700; letter-spacing: 2px; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }
        .ms { background: #e50914; padding: 2px 6px; border-radius: 2px; font-size: 12px; }
        h1 { font-size: clamp(32px, 5vw, 56px); font-weight: 800; line-height: 1.1; margin-bottom: 14px; text-shadow: 2px 2px 8px rgba(0,0,0,0.6); }
        .meta { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; font-size: 14px; margin-bottom: 14px; }
        .match { color: #46d369; font-weight: 700; }
        .badge { border: 1px solid rgba(255,255,255,0.4); padding: 1px 6px; font-size: 12px; }
        .desc {
          font-size: 16px; line-height: 1.45; margin-bottom: 22px;
          display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;
          text-shadow: 1px 1px 4px rgba(0,0,0,0.8);
        }
        .actions { display: flex; gap: 12px; }
        .btn {
          border: none; border-radius: 4px; padding: 10px 28px; font-size: 16px; font-weight: 700;
          cursor: pointer; display: inline-flex; align-items: center; gap: 8px;
        }
        .play { background: #fff; color: #000; text-decoration: none; }
        .play:hover { background: rgba(255,255,255,0.75); }
        .info { background: rgba(109,109,110,0.7); color: #fff; }
        .rows { margin-top: -80px; position: relative; z-index: 2; padding-bottom: 48px; }
        .footer { padding: 40px 4% 60px; color: #808080; font-size: 13px; }
        .footer p { margin-bottom: 20px; }
        .cols { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px 24px; max-width: 700px; margin-bottom: 24px; }
        .cols a:hover { text-decoration: underline; }
        .copy { margin-top: 16px; }
        @media (max-width: 900px) {
          .menu { display: none; }
          .hero-content { max-width: 90%; }
          .cols { grid-template-columns: 1fr 1fr; }
        }
      `}</style>
    </div>
  );
}

function Row({ title, items }: { title: string; items: Media[] }) {
  return (
    <section className="row">
      <h2>{title}</h2>
      <div className="track">
        {items.map((m) => (
          <Link key={m.id + title} href={`/watch/${m.id}`} className="card">
            <img src={m.poster} alt={m.title} loading="lazy" />
            <span className="title">{m.title}</span>
          </Link>
        ))}
      </div>
      <style jsx>{`
        .row { padding: 0 4%; margin-bottom: 28px; }
        h2 { font-size: 18px; font-weight: 700; margin-bottom: 10px; color: #e5e5e5; }
        .track {
          display: flex; gap: 8px; overflow-x: auto; padding-bottom: 8px;
          scroll-snap-type: x mandatory;
        }
        .card {
          flex: 0 0 auto; width: 160px; scroll-snap-align: start;
          position: relative; transition: transform 0.25s ease;
          text-decoration: none; color: #fff;
        }
        .card:hover { transform: scale(1.08); z-index: 2; }
        .card img {
          width: 100%; aspect-ratio: 2/3; object-fit: cover; border-radius: 4px;
          background: #222; display: block;
        }
        .title {
          display: block; font-size: 12px; margin-top: 6px; color: #d2d2d2;
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        }
        @media (min-width: 1100px) { .card { width: 180px; } }
      `}</style>
    </section>
  );
}
