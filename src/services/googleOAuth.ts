const GOOGLE_CLIENT_ID =
  ((import.meta as unknown as { env?: Record&lt;string, string&gt; }).env?.VITE_GOOGLE_CLIENT_ID || "").trim() ||
  "1000000000000-nolimitcoder.apps.googleusercontent.com";

export interface GoogleProfile {
  sub: string;
  name?: string;
  email?: string;
  picture?: string;
}

export function startGoogleOAuth(): void {
  const redirectUri = window.location.origin;
  const authUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");

  authUrl.searchParams.set("client_id", GOOGLE_CLIENT_ID);
  authUrl.searchParams.set("redirect_uri", redirectUri);
  authUrl.searchParams.set("response_type", "token");
  authUrl.searchParams.set("scope", "openid email profile");
  authUrl.searchParams.set("prompt", "select_account");

  const popup = window.open(
    authUrl.toString(),
    "google_oauth",
    "width=520,height=640",
  );

  if (!popup) {
    window.location.assign(authUrl.toString());
  }
}

export async function handleGoogleOAuthCallback(): Promise&lt;void&gt; {
  const hash = new URLSearchParams(window.location.hash.slice(1));
  const accessToken = hash.get("access_token");

  if (!accessToken) return;

  window.history.replaceState(
    null,
    document.title,
    `${window.location.pathname}${window.location.search}`,
  );

  try {
    const response = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    if (!response.ok) return;

    const profile = (await response.json()) as GoogleProfile;
    window.dispatchEvent(
      new CustomEvent&lt;GoogleProfile&gt;("google-oauth-success", {
        detail: profile,
      }),
    );

    if (window.opener &amp;&amp; !window.opener.closed) {
      window.opener.postMessage(
        { type: "google-oauth-success", profile },
        window.location.origin,
      );
    }
  } catch {
    // Callback errors are left unobtrusive; the sign-in screen remains available.
  }
}