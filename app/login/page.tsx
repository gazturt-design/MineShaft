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
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (ready && user) router.replace("/mobile");
  }, [ready, user, router]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    const res = mode === "login" ? login(email, password) : register(email, password, name);
    setBusy(false);
    if (!res.ok) {
      setError(res.error || "Erreur");
      return;
    }
    router.replace("/mobile");
  };

  return (
    <div className="page">
      <div className="bg" />
      <header className="top">
        <span className="logo">MINESHAFT</span>
      </header>
      <main className="card">
        <h1>{mode === "login" ? "Connexion" : "Créer un compte"}</h1>
        <form onSubmit={submit}>
          {mode === "register" && (
            <label>
              Nom
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Younes" autoComplete="name" />
            </label>
          )}
          <label>
            E-mail
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" autoComplete="email" required />
          </label>
          <label>
            Mot de passe
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" autoComplete={mode === "login" ? "current-password" : "new-password"} required />
          </label>
          {error && <p className="err">{error}</p>}
          <button type="submit" className="submit" disabled={busy}>
            {mode === "login" ? "Se connecter" : "S'inscrire"}
          </button>
        </form>
        <p className="switch">
          {mode === "login" ? (
            <>
              Nouveau sur MineShaft ?{" "}
              <button type="button" onClick={() => { setMode("register"); setError(""); }}>S'inscrire</button>
            </>
          ) : (
            <>
              Déjà un compte ?{" "}
              <button type="button" onClick={() => { setMode("login"); setError(""); }}>Se connecter</button>
            </>
          )}
        </p>
      </main>
      <style jsx>{`
        .page { min-height: 100vh; position: relative; display: flex; flex-direction: column; color: #fff; font-family: "Netflix Sans", "Helvetica Neue", sans-serif; }
        .bg { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,.85) 0%, rgba(0,0,0,.55) 50%, rgba(0,0,0,.4) 100%), url(https://image.tmdb.org/t/p/w1280/xJHokMblJvuhCVNmr9fM0qG4Fko.jpg) center/cover; z-index: 0; }
        .top { position: relative; z-index: 1; padding: 24px 6%; }
        .logo { color: #e50914; font-weight: 900; font-size: 1.8rem; letter-spacing: 0.5px; }
        .card { position: relative; z-index: 1; width: min(420px, 92%); margin: 40px auto 60px; background: rgba(0, 0, 0, 0.78); border-radius: 6px; padding: 36px 32px 40px; }
        h1 { font-size: 28px; font-weight: 700; margin-bottom: 22px; }
        label { display: block; font-size: 13px; color: #b3b3b3; margin-bottom: 14px; }
        input { display: block; width: 100%; margin-top: 6px; border: 0; border-radius: 4px; background: #333; color: #fff; padding: 14px 12px; font-size: 15px; }
        input:focus { outline: 2px solid #fff; outline-offset: 0; }
        .err { color: #e87c03; font-size: 13px; margin-bottom: 12px; }
        .submit { width: 100%; border: 0; border-radius: 4px; background: #e50914; color: #fff; font-weight: 700; font-size: 16px; padding: 14px; margin-top: 8px; cursor: pointer; }
        .submit:disabled { opacity: 0.6; }
        .switch { margin-top: 20px; color: #737373; font-size: 14px; }
        .switch button { border: 0; background: none; color: #fff; font-size: 14px; cursor: pointer; text-decoration: underline; }
      `}</style>
    </div>
  );
}
