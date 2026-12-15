"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth";

function detect(): "mobile" | "tablet" | "tv" | "pc" {
  if (typeof window === "undefined") return "pc";
  const ua = navigator.userAgent || "";
  const w = window.innerWidth;
  if (/TV|SmartTV|SMART-TV|Web0S|BRAVIA|AFT|AppleTV|CrKey/i.test(ua)) return "tv";
  if (w >= 1200 && matchMedia("(pointer: fine)").matches) return "pc";
  if (w >= 768 && w < 1200) return "tablet";
  if (w < 768 || /Mobi|Android.*Mobile|iPhone|iPod/i.test(ua)) return "mobile";
  if (w >= 900) return "pc";
  return "mobile";
}

export default function Hub() {
  const router = useRouter();
  const { user, ready } = useAuth();

  useEffect(() => {
    if (!ready) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    router.replace(`/${detect()}`);
  }, [ready, user, router]);

  return (
    <div style={{ minHeight: "100vh", background: "#141414", color: "#fff", fontFamily: "Netflix Sans, Helvetica Neue, sans-serif", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24, padding: 24 }}>
      <h1 style={{ color: "#E50914", fontSize: 40, fontWeight: 900 }}>MINESHAFT</h1>
      <p style={{ color: "#a3a3a3" }}>{ready ? (user ? "Redirection…" : "Connexion…") : "Chargement…"}</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: 12, width: "100%", maxWidth: 640 }}>
        {[["/login", "Connexion"], ["/mobile", "Mobile"], ["/tablet", "Tablette"], ["/pc", "PC"], ["/tv", "TV"]].map(([href, label]) => (
          <Link key={href} href={href} style={{ background: "#222", border: "1px solid #333", borderRadius: 8, padding: "20px 12px", textAlign: "center", fontWeight: 700 }}>
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}
