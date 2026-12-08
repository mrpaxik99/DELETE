import type { GoogleProfile } from "../types/auth";

function decodeBase64Url(value: string): string {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized.padEnd(
    normalized.length + ((4 - (normalized.length % 4)) % 4),
    "=",
  );

  return atob(padded);
}

export function decodeGoogleCredential(token: string): GoogleProfile | null {
  try {
    const payload = token.split(".")[1];
    if (!payload) return null;

    const data = JSON.parse(decodeBase64Url(payload)) as {
      name?: string;
      email?: string;
      picture?: string;
    };

    if (!data.email) return null;

    return {
      name: data.name || "Uživatel Google",
      email: data.email,
      picture: data.picture,
    };
  } catch {
    return null;
  }
}