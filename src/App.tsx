import { useEffect } from "react";
import { SignInPanel } from "./components/auth/SignInPanel";
import { handleGoogleOAuthCallback } from "./services/googleOAuth";

export default function App() {
  useEffect(() =&gt; {
    void handleGoogleOAuthCallback();
  }, []);

  return &lt;SignInPanel /&gt;;
}