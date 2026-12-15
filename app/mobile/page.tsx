"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CATALOG, rows, type Media } from "@/lib/catalog";
import { useAuth } from "@/lib/auth";
import {
  IconClips,
  IconClose,
  IconHome,
  IconLogout,
  IconPlay,
  IconPlus,
  IconSearch,
  IconShare,
  IconThumb,
  IconUser,
} from "@/components/Icons";

const CHIPS = ["Séries", "Films", "Nouveautés"];

export default function MobileHome() {
  const router = useRouter();
  const { user, ready, logout } = useAuth();
  const sections = useMemo(() => rows(), []);
  const hero = CATALOG[0];
  const continueWatch = useMemo(() => CATALOG.slice(0, 5), []);
  const [chip, setChip] = useState(-1);
  const [tab, setTab] = useState(0);
  const [detail, setDetail] = useState<Media | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (ready && !user) router.replace("/login");
  }, [ready, user, router]);

  const play = (m: Media) => router.push(`/watch/${m.id}?from=mobile`);

  if (!ready || !user) {
    return <div className="boot" />;
  }

  return (
    <div className="root">
      <header className="top">
        <div className="top-row">
          <span className="logo">MINESHAFT</span>
          <div className="top-right">
            <button type="button" className="icon" aria-label="Recherche" onClick={() => setTab(2)}>
              <IconSearch size={20} stroke={1.6} />
            </button>
            <button type="button" className="avatar" onClick={() => setMenuOpen((v) => !v)} aria-label="Profil">
              {user.avatar}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="menu">
            <p className="menu-name">{user.name}</p>
            <p className="menu-mail">{user.email}</p>
            <button type="button" className="menu-out" onClick={() => { logout(); router.replace("/login"); }}>
              <IconLogout size={16} /> Déconnexion
            </button>
          </div>
        )}
        <div className="chips">
          {CHIPS.map((c, i) => (
            <button key={c} type="button" className={chip === i ? "chip on" : "chip"} onClick={() => setChip(chip === i ? -1 : i)}>
              {c}
            </button>
          ))}
        </div>
      </header>

      <section className="hero">
        <div className="hero-img" style={{ backgroundImage: `url(${hero.backdrop || hero.poster})` }}>
          <div className="hero-fade" />
          <div className="hero-content">
            <h1>{hero.title}</h1>
            <p>{hero.overview}</p>
            <div className="hero-btns">
              <button type="button" className="btn-play" onClick={() => play(hero)}>
                <IconPlay size={16} /> Lecture
              </button>
              <button type="button" className="btn-list">
                <IconPlus size={16} /> Liste
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="row">
        <h2>Reprendre</h2>
        <div className="track">
          {continueWatch.map((m) => (
            <button type="button" key={"c" + m.id} className="cw" onClick={() => play(m)}>
              <img src={m.poster} alt={m.title} loading="lazy" />
              <span className="bar"><i style={{ width: `${25 + (m.id % 55)}%` }} /></span>
            </button>
          ))}
        </div>
      </section>

      {sections.map((row) => (
        <section key={row.title} className="row">
          <h2>{row.title}</h2>
          <div className="track">
            {row.items.map((m) => (
              <button type="button" key={row.title + m.id} className="card" onClick={() => setDetail(m)}>
                <img src={m.poster} alt={m.title} loading="lazy" />
              </button>
            ))}
          </div>
        </section>
      ))}

      <div className="spacer" />

      <nav className="nav">
        {[
          { l: "Accueil", icon: <IconHome size={20} stroke={1.6} /> },
          { l: "Extraits", icon: <IconClips size={20} stroke={1.6} /> },
          { l: "Recherche", icon: <IconSearch size={20} stroke={1.6} /> },
          { l: "Profil", icon: <IconUser size={20} stroke={1.6} /> },
        ].map((t, i) => (
          <button key={t.l} type="button" className={tab === i ? "nav-item on" : "nav-item"} onClick={() => { setTab(i); if (i === 3) setMenuOpen(true); }}>
            {t.icon}
            <span>{t.l}</span>
          </button>
        ))}
      </nav>

      {detail && (
        <div className="sheet">
          <div className="sheet-dim" onClick={() => setDetail(null)} />
          <div className="sheet-box">
            <button type="button" className="sheet-close" onClick={() => setDetail(null)}>
              <IconClose size={16} />
            </button>
            <div className="sheet-hero" style={{ backgroundImage: `url(${detail.backdrop || detail.poster})` }} />
            <div className="sheet-body">
              <h2>{detail.title}</h2>
              <p className="meta">
                {detail.year}
                {detail.rating ? ` · ${detail.rating}` : ""}
                {detail.type === "tv" ? " · Série" : " · Film"}
              </p>
              <button type="button" className="btn-play full" onClick={() => play(detail)}>
                <IconPlay size={16} /> Lecture
              </button>
              <p className="desc">{detail.overview}</p>
              <div className="actions">
                <button type="button"><IconPlus size={18} /><span>Ma liste</span></button>
                <button type="button"><IconThumb size={18} /><span>J'aime</span></button>
                <button type="button"><IconShare size={18} /><span>Partager</span></button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .boot{min-height:100vh;background:#000}
        .root{min-height:100vh;background:#000;color:#fff;padding-bottom:64px}
        .top{position:sticky;top:0;z-index:20;background:linear-gradient(#000 70%,transparent);padding:12px 0 0}
        .top-row{display:flex;align-items:center;justify-content:space-between;padding:0 16px 10px}
        .logo{color:#e50914;font-weight:800;font-size:18px;letter-spacing:.5px}
        .top-right{display:flex;align-items:center;gap:16px}
        .icon{border:0;background:none;color:#fff;display:grid;place-items:center;padding:0}
        .avatar{width:26px;height:26px;border-radius:3px;border:0;background:#e50914;color:#fff;font-size:12px;font-weight:700;display:grid;place-items:center}
        .menu{position:absolute;right:12px;top:44px;width:200px;background:#141414;border:1px solid #2a2a2a;border-radius:6px;padding:14px;z-index:30}
        .menu-name{font-size:14px;font-weight:600}
        .menu-mail{font-size:11px;color:#808080;margin:2px 0 12px}
        .menu-out{width:100%;border:0;background:none;color:#e5e5e5;display:flex;align-items:center;gap:8px;font-size:13px;padding:6px 0}
        .chips{display:flex;gap:8px;padding:0 16px 12px;overflow-x:auto}
        .chips::-webkit-scrollbar{display:none}
        .chip{flex:0 0 auto;border:1px solid rgba(255,255,255,.35);background:transparent;color:#fff;border-radius:999px;padding:6px 14px;font-size:13px}
        .chip.on{background:#fff;color:#000;border-color:#fff}
        .hero{padding:0 12px}
        .hero-img{position:relative;border-radius:8px;overflow:hidden;min-height:380px;background-size:cover;background-position:center top;display:flex;align-items:flex-end}
        .hero-fade{position:absolute;inset:0;background:linear-gradient(to top,#000 0%,rgba(0,0,0,.5) 40%,transparent 70%)}
        .hero-content{position:relative;z-index:1;width:100%;padding:24px 16px 18px;text-align:center}
        .hero-content h1{font-size:28px;font-weight:800;line-height:1.1;margin-bottom:8px}
        .hero-content p{font-size:13px;color:#cfcfcf;line-height:1.4;margin-bottom:14px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
        .hero-btns{display:flex;gap:8px}
        .btn-play,.btn-list{flex:1;border:0;border-radius:4px;padding:11px;font-size:14px;font-weight:600;display:inline-flex;align-items:center;justify-content:center;gap:6px}
        .btn-play{background:#fff;color:#000}
        .btn-list{background:rgba(109,109,110,.7);color:#fff}
        .btn-play.full{width:100%;margin-bottom:14px}
        .row{margin-top:22px}
        .row h2{font-size:16px;font-weight:600;padding:0 16px 10px;color:#e5e5e5}
        .track{display:flex;gap:6px;overflow-x:auto;padding:0 16px;-webkit-overflow-scrolling:touch;scrollbar-width:none}
        .track::-webkit-scrollbar{display:none}
        .cw{flex:0 0 40vw;max-width:170px;border:0;padding:0;background:#1a1a1a;border-radius:4px;overflow:hidden;position:relative;aspect-ratio:16/9}
        .cw img{width:100%;height:100%;object-fit:cover}
        .bar{position:absolute;left:0;right:0;bottom:0;height:3px;background:#404040}
        .bar i{display:block;height:100%;background:#e50914}
        .card{flex:0 0 28vw;max-width:110px;border:0;padding:0;background:none}
        .card img{width:100%;aspect-ratio:2/3;object-fit:cover;border-radius:4px;background:#1a1a1a}
        .spacer{height:28px}
        .nav{position:fixed;bottom:0;left:0;right:0;height:56px;background:rgba(0,0,0,.92);border-top:1px solid #1a1a1a;display:flex;z-index:25;padding-bottom:env(safe-area-inset-bottom)}
        .nav-item{flex:1;border:0;background:none;color:#6b6b6b;font-size:9px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px}
        .nav-item.on{color:#fff}
        .sheet{position:fixed;inset:0;z-index:40}
        .sheet-dim{position:absolute;inset:0;background:rgba(0,0,0,.6)}
        .sheet-box{position:absolute;left:0;right:0;bottom:0;top:12%;background:#141414;border-radius:12px 12px 0 0;overflow:auto}
        .sheet-close{position:absolute;top:12px;right:12px;z-index:2;width:30px;height:30px;border-radius:50%;border:0;background:#2a2a2a;color:#fff;display:grid;place-items:center}
        .sheet-hero{height:180px;background-size:cover;background-position:center top}
        .sheet-body{padding:16px 16px 40px}
        .sheet-body h2{font-size:22px;font-weight:700;margin-bottom:6px}
        .meta{font-size:13px;color:#a3a3a3;margin-bottom:14px}
        .desc{font-size:13px;line-height:1.45;color:#d0d0d0;margin-bottom:18px}
        .actions{display:flex;justify-content:space-around}
        .actions button{border:0;background:none;color:#a3a3a3;font-size:11px;display:flex;flex-direction:column;align-items:center;gap:6px}
        .actions button :global(svg){color:#fff}
      `}</style>
    </div>
  );
}
