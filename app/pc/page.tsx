"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { CATALOG, rows } from "@/lib/catalog";

export default function PCHome() {
  const router = useRouter();
  const sections = useMemo(() => rows(), []);
  const hero = CATALOG[0];
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <div className="root">
      <header className={scrolled ? "nav solid" : "nav"}>
        <div className="left">
          <Link href="/pc" className="brand">MINESHAFT</Link>
          <nav>
            <span className="on">Accueil</span>
            <span>Séries</span>
            <span>Films</span>
            <span>Ma liste</span>
          </nav>
        </div>
        <div className="right">
          <Link href="/mobile" className="dev">Mobile</Link>
          <Link href="/tablet" className="dev">Tablette</Link>
          <Link href="/tv" className="dev">TV</Link>
          <span className="av">M</span>
        </div>
      </header>
      <section className="hero" style={{ backgroundImage: `linear-gradient(to top,#141414 8%,transparent 40%),linear-gradient(77deg,rgba(0,0,0,.8),transparent 55%),url(${hero.backdrop})` }}>
        <div className="hc">
          <p className="tag"><span className="ms">MS</span> ORIGINAL</p>
          <h1>{hero.title}</h1>
          <p className="meta"><span className="match">98 % de match</span> {hero.year} <span className="b">{hero.rating}</span> HD</p>
          <p className="desc">{hero.overview}</p>
          <div className="acts">
            <button type="button" className="play" onClick={() => router.push(`/watch/${hero.id}?from=pc`)}>▶ Lecture</button>
            <button type="button" className="info">Infos</button>
          </div>
        </div>
      </section>
      <main className="rows">
        {sections.map((row) => (
          <section key={row.title} className="row">
            <h2>{row.title}</h2>
            <div className="track">
              {row.items.map((m) => (
                <Link key={row.title + m.id} href={`/watch/${m.id}?from=pc`} className="card">
                  <img src={m.poster} alt={m.title} loading="lazy" />
                  <span>{m.title}</span>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </main>
      <style jsx>{`
        .root { min-height: 100vh; background: #141414; color: #fff; font-family: "Netflix Sans","Helvetica Neue",sans-serif; }
        .nav { position: fixed; inset: 0 0 auto; z-index: 20; height: 68px; display: flex; align-items: center; justify-content: space-between; padding: 0 4%; background: linear-gradient(180deg,rgba(0,0,0,.7),transparent); }
        .nav.solid { background: #141414; }
        .left { display: flex; gap: 24px; align-items: center; }
        .brand { color: #E50914; font-weight: 900; font-size: 1.5rem; text-decoration: none; }
        nav { display: flex; gap: 16px; font-size: 14px; color: #e5e5e5; }
        nav .on { color: #fff; font-weight: 700; }
        .right { display: flex; gap: 12px; align-items: center; }
        .dev { font-size: 12px; color: #808080; text-decoration: none; }
        .av { width: 32px; height: 32px; background: #E50914; border-radius: 4px; display: grid; place-items: center; font-weight: 700; }
        .hero { height: 75vh; min-height: 480px; background-size: cover; background-position: center 20%; display: flex; align-items: flex-end; padding: 0 4% 14%; }
        .hc { max-width: 38%; }
        .tag { font-size: 13px; font-weight: 700; letter-spacing: .12em; margin-bottom: 10px; display: flex; gap: 8px; align-items: center; }
        .ms { background: #E50914; padding: 2px 5px; border-radius: 2px; font-size: 11px; letter-spacing: 0; }
        h1 { font-size: clamp(28px,3.5vw,52px); font-weight: 800; margin-bottom: 12px; }
        .meta { font-size: 14px; margin-bottom: 12px; display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
        .match { color: #46D369; font-weight: 700; }
        .b { border: 1px solid hsla(0,0%,100%,.4); padding: 0 5px; font-size: 12px; }
        .desc { font-size: 15px; line-height: 1.4; margin-bottom: 18px; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
        .acts { display: flex; gap: 10px; }
        .play, .info { border: 0; border-radius: 4px; padding: 10px 24px; font-weight: 700; font-size: 15px; cursor: pointer; }
        .play { background: #fff; color: #000; }
        .info { background: rgba(109,109,110,.7); color: #fff; }
        .play:hover { background: rgba(255,255,255,.8); }
        .rows { margin-top: -90px; position: relative; z-index: 2; padding-bottom: 48px; }
        .row { padding: 0 4%; margin-bottom: 28px; }
        h2 { font-size: 18px; color: #e5e5e5; margin-bottom: 10px; }
        .track { display: flex; gap: 6px; overflow-x: auto; padding-bottom: 8px; }
        .track::-webkit-scrollbar { height: 6px; }
        .track::-webkit-scrollbar-thumb { background: #333; border-radius: 3px; }
        .card { flex: 0 0 160px; text-decoration: none; color: #fff; transition: transform .2s; }
        .card:hover { transform: scale(1.08); z-index: 2; }
        .card img { width: 100%; aspect-ratio: 2/3; object-fit: cover; border-radius: 4px; background: #222; display: block; }
        .card span { display: block; font-size: 12px; margin-top: 6px; color: #d2d2d2; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      `}</style>
    </div>
  );
}
