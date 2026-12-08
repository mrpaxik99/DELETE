const GOOGLE_CLIENT_ID = (
  (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env
    ?.VITE_GOOGLE_CLIENT_ID ?? ""
).trim() || "1000000000000-nolimitcoder.apps.googleusercontent.com";

const GOOGLE_AUTH_ENDPOINT = "https://accounts.google.com/o/oauth2/v2/auth";
const GOOGLE_USERINFO_ENDPOINT = "https://www.googleapis.com/oauth2/v3/userinfo";

export interface GoogleUserInfo {
  sub: string;
  name?: string;
  given_name?: string;
  family_name?: string;
  picture?: string;
  email?: string;
  email_verified?: boolean;
  locale?: string;
}

/** Opens Google's real OAuth authorization page in a popup. */
export function startGoogleOAuth(): Window | null {
  const redirectUri = window.location.origin;
  const params = new URLSearchParams({
    client_id: GOOGLE_CLIENT_ID,
    redirect_uri: redirectUri,
    response_type: "token",
    scope: "openid email profile",
    prompt: "select_account",
  });
  const authUrl = `${GOOGLE_AUTH_ENDPOINT}?${params.toString()}`;
  const popup = window.open(
    authUrl,
    "google_oauth",
    "width=520,height=640",
  );

  if (!popup) {
    window.location.assign(authUrl);
    return null;
  }

  return popup;
}

/** Reads an access token returned in the current URL hash and fetches its profile. */
export async function getGoogleUserInfoFromCallback(): Promise<GoogleUserInfo | null> {
  const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  const accessToken = hash.get("access_token");

  if (!accessToken) {
    return null;
  }

  const response = await fetch(GOOGLE_USERINFO_ENDPOINT, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (!response.ok) {
    throw new Error(`Google user info request failed (${response.status}).`);
  }

  return (await response.json()) as GoogleUserInfo;
}

export const signInWithGoogle = startGoogleOAuth;
export const loginWithGoogle = startGoogleOAuth;