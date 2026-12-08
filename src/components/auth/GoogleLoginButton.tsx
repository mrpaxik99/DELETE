import { useEffect } from "react";
import { GoogleMark } from "./GoogleMark";

const GOOGLE_CLIENT_ID =
  (
    (import.meta as unknown as { env?: Record<string, string> }).env
      ?.VITE_GOOGLE_CLIENT_ID || ""
  ).trim() || "1000000000000-nolimitcoder.apps.googleusercontent.com";

function GoogleLoginButton() {
  useEffect(() => {
    const accessToken = new URLSearchParams(
      window.location.hash.replace(/^#/, ""),
    ).get("access_token");

    if (!accessToken) return;

    void fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
      headers: { Authorization: `Bearer ${accessToken}` },
    })
      .then((response) => {
        if (!response.ok) throw new Error("Unable to retrieve Google profile.");
        return response.json();
      })
      .then((profile: unknown) => {
        window.dispatchEvent(
          new CustomEvent("google-oauth-user", { detail: profile }),
        );
      })
      .catch((error: unknown) => {
        console.error("Google sign-in could not be completed.", error);
      })
      .finally(() => {
        window.history.replaceState(
          null,
          "",
          `${window.location.pathname}${window.location.search}`,
        );
      });
  }, []);

  const handleClick = () => {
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

    if (!popup) window.location.assign(authUrl.toString());
  };

  return (
    <button
      className="google-login-button"
      type="button"
      onClick={handleClick}
    >
      <GoogleMark />
      <span>Continue with Google</span>
      <span className="button-arrow" aria-hidden="true">
        →
      </span>
    </button>
  );
}

export { GoogleLoginButton };
export default GoogleLoginButton;