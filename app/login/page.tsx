"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";

export default function LoginPage() {
  const { user, ready, login, register } = useAuth();
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (ready && user) router.replace("/mobile");
  }, [ready, user, router]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const res = mode === "login" ? login(email, password) : register(email, password, name);
    if (!res.ok) {
      setError(res.error || "Erreur");
      return;
    }
    router.replace("/mobile");
  };

  return (
    <div className="page">
      <div className="veil" />
      <header>
        <span className="logo">MINESHAFT</span>
      </header>
      <form className="box" onSubmit={submit}>
        <h1>{mode === "login" ? "Connexion" : "Inscription"}</h1>
        {mode === "register" && (
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nom" autoComplete="name" />
        )}
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="E-mail" autoComplete="email" required />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Mot de passe" autoComplete={mode === "login" ? "current-password" : "new-password"} required />
        {error && <p className="err">{error}</p>}
        <button type="submit" className="go">
          {mode === "login" ? "Se connecter" : "Créer un compte"}
        </button>
        <p className="alt">
          {mode === "login" ? (
            <>
              Nouveau ?{" "}
              <button type="button" onClick={() => { setMode("register"); setError(""); }}>S'inscrire</button>
            </>
          ) : (
            <>
              Déjà un compte ?{" "}
              <button type="button" onClick={() => { setMode("login"); setError(""); }}>Connexion</button>
            </>
          )}
        </p>
      </form>
      <style jsx>{`
        .page {
          min-height: 100vh;
          position: relative;
          background: #000 url(https://image.tmdb.org/t/p/w1280/xJHokMblJvuhCVNmr9fM0qG4Fko.jpg) center/cover;
          color: #fff;
          font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
        }
        .veil { position: absolute; inset: 0; background: rgba(0, 0, 0, 0.65); }
        header { position: relative; z-index: 1; padding: 28px 6%; }
        .logo { color: #e50914; font-weight: 800; font-size: 1.6rem; letter-spacing: 0.4px; }
        .box {
          position: relative; z-index: 1; width: min(400px, 90%); margin: 48px auto;
          background: rgba(0, 0, 0, 0.82); border-radius: 4px; padding: 40px 32px;
        }
        h1 { font-size: 26px; font-weight: 700; margin-bottom: 20px; }
        input {
          width: 100%; border: 0; border-radius: 4px; background: #333; color: #fff;
          padding: 14px 12px; font-size: 15px; margin-bottom: 12px;
        }
        input::placeholder { color: #8c8c8c; }
        .err { color: #e87c03; font-size: 13px; margin-bottom: 10px; }
        .go {
          width: 100%; border: 0; border-radius: 4px; background: #e50914; color: #fff;
          font-weight: 700; font-size: 15px; padding: 14px; margin-top: 8px;
        }
        .alt { margin-top: 18px; color: #8c8c8c; font-size: 14px; }
        .alt button { border: 0; background: none; color: #fff; font-size: 14px; text-decoration: underline; }
      `}</style>
    </div>
  );
}
