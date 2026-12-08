import { useCallback, useState } from "react";
import type { GoogleProfile } from "../types/auth";
import { decodeGoogleCredential } from "../utils/decodeGoogleCredential";

export function useGoogleLogin() {
  const [profile, setProfile] = useState<GoogleProfile | null>(null);
  const [credential, setCredential] = useState<string | null>(null);
  const [status, setStatus] = useState("");

  const handleCredential = useCallback((token: string) => {
    const decodedProfile = decodeGoogleCredential(token);

    if (!decodedProfile) {
      setStatus("Google přihlášení proběhlo, ale profil se nepodařilo načíst.");
      return;
    }

    setCredential(token);
    setProfile(decodedProfile);
    setStatus("Google vrátil přihlašovací token. Pro ověření účtu ho ověřte na serveru.");
  }, []);

  const signOut = useCallback(() => {
    window.google?.accounts?.id?.disableAutoSelect();
    setProfile(null);
    setCredential(null);
    setStatus("Odhlášeno.");
  }, []);

  return { profile, credential, status, setStatus, handleCredential, signOut };
}