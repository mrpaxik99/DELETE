import type { GoogleCredentialResponse } from "../types/auth";

export interface GoogleButtonOptions {
  type: "standard";
  theme: "outline";
  size: "large";
  text: "signin_with";
  shape: "pill";
  width: number;
}

export interface GoogleIdentityApi {
  initialize: (options: {
    client_id: string;
    callback: (response: GoogleCredentialResponse) => void;
  }) => void;
  renderButton: (element: HTMLElement, options: GoogleButtonOptions) => void;
  disableAutoSelect: () => void;
}

interface GoogleIdentityNamespace {
  initialize: GoogleIdentityApi["initialize"];
  renderButton: GoogleIdentityApi["renderButton"];
  disableAutoSelect: GoogleIdentityApi["disableAutoSelect"];
}

interface GoogleWindow {
  google?: {
    accounts?: {
      id?: GoogleIdentityNamespace;
    };
  };
}

let identityPromise: Promise<GoogleIdentityApi> | null = null;

function getIdentityApi(): GoogleIdentityApi | null {
  const googleWindow = window as GoogleWindow;
  const identity = googleWindow.google?.accounts?.id;

  if (!identity) return null;

  return {
    initialize: identity.initialize,
    renderButton: identity.renderButton,
    disableAutoSelect: identity.disableAutoSelect,
  };
}

export function loadGoogleIdentity(): Promise<GoogleIdentityApi> {
  const availableApi = getIdentityApi();
  if (availableApi) return Promise.resolve(availableApi);

  if (identityPromise) return identityPromise;

  identityPromise = new Promise<GoogleIdentityApi>((resolve, reject) => {
    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://accounts.google.com/gsi/client"]',
    );
    const script = existingScript ?? document.createElement("script");

    const handleLoad = () => {
      const api = getIdentityApi();
      if (api) {
        resolve(api);
      } else {
        reject(new Error("Google Identity Services se nepodařilo načíst."));
      }
    };

    const handleError = () => {
      reject(new Error("Skript Google Identity Services se nepodařilo načíst."));
    };

    script.addEventListener("load", handleLoad, { once: true });
    script.addEventListener("error", handleError, { once: true });

    if (!existingScript) {
      script.src = "https://accounts.google.com/gsi/client";
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }
  }).catch((error: unknown) => {
    identityPromise = null;
    throw error;
  });

  return identityPromise;
}

export function initializeGoogleSignIn(
  api: GoogleIdentityApi,
  clientId: string,
  callback: (response: GoogleCredentialResponse) => void,
): void {
  api.initialize({
    client_id: clientId,
    callback,
  });
}