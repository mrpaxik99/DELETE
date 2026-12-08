import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, CircleAlert, LockKeyhole, LogOut } from "lucide-react";
import { initializeGoogleSignIn, loadGoogleIdentity } from "../services/googleIdentity";
import type { GoogleCredentialResponse } from "../types/auth";
import type { GoogleProfile } from "../types/auth";

interface GoogleLoginCardProps {
  profile: GoogleProfile | null;
  status: string;
  onCredential: (token: string) => void;
  onSignOut: () => void;
}

const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID || "";

export function GoogleLoginCard({
  profile,
  status,
  onCredential,
  onSignOut,
}: GoogleLoginCardProps) {
  const buttonRef = useRef<HTMLDivElement>(null);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    if (!clientId || !buttonRef.current) return;

    let cancelled = false;

    loadGoogleIdentity()
      .then((api) => {
        if (cancelled || !buttonRef.current) return;

        initializeGoogleSignIn(api, clientId, (response: GoogleCredentialResponse) => {
          if (response.credential) onCredential(response.credential);
        });

        api.renderButton(buttonRef.current, {
          type: "standard",
          theme: "outline",
          size: "large",
          text: "signin_with",
          shape: "pill",
          width: Math.min(buttonRef.current.clientWidth || 320, 360),
        });
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setLoadError(
            error instanceof Error
              ? error.message
              : "Připojení ke Google se nepodařilo připravit.",
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [onCredential]);

  return (
    <main className="page-shell">
      <section className="login-card" aria-labelledby="login-title">
        <div className="brand-mark" aria-hidden="true">
          <span className="google-g">G</span>
        </div>

        {profile ? (
          <>
            <div className="success-mark" aria-hidden="true"><Check size={22} /></div>
            <p className="eyebrow">PŘIHLÁŠENÍ</p>
            <h1 id="login-title">Vítejte, {profile.name}</h1>
            <p className="description">Google účet byl připojen k této relaci.</p>
            <div className="profile-row">
              {profile.picture ? (
                <img src={profile.picture} alt="" className="avatar" referrerPolicy="no-referrer" />
              ) : (
                <div className="avatar avatar-fallback">{profile.name.charAt(0).toUpperCase()}</div>
              )}
              <div className="profile-copy">
                <strong>{profile.name}</strong>
                <span>{profile.email}</span>
              </div>
            </div>
            <p className="security-note">
              Tento profil je načtený z tokenu v prohlížeči. Před udělením přístupu
              ověřte ID token na backendu.
            </p>
            <button className="secondary-button" onClick={onSignOut}>
              <LogOut size={16} /> Odhlásit
            </button>
          </>
        ) : (
          <>
            <p className="eyebrow">VÁŠ ÚČET, JEDNODUŠE</p>
            <h1 id="login-title">Přihlaste se</h1>
            <p className="description">
              Pokračujte bezpečně pomocí svého účtu Google.
            </p>

            {clientId ? (
              <div className="google-button-wrap">
                <div ref={buttonRef} className="google-button-slot" />
              </div>
            ) : (
              <button
                className="setup-button"
                onClick={() =>
                  setLoadError("Doplňte VITE_GOOGLE_CLIENT_ID do .env a restartujte vývojový server.")
                }
              >
                <span className="google-g small-g">G</span>
                Přihlásit se přes Google
                <ArrowRight size={17} />
              </button>
            )}

            {(loadError || status) && (
              <div className={`status-message ${loadError ? "status-error" : ""}`} role="status">
                <CircleAlert size={17} />
                <span>{loadError || status}</span>
              </div>
            )}

            <div className="privacy-line">
              <LockKeyhole size={15} />
              <span>Přihlášení zajišťují služby Google Identity Services.</span>
            </div>
            <p className="fine-print">
              Pokračováním se otevře ověřovací dialog Google. Přihlašovací údaje
              se nezpracovávají přímo v této aplikaci.
            </p>
          </>
        )}
      </section>
      <footer className="page-footer">Jednoduché a bezpečné přihlášení</footer>
    </main>
  );
}