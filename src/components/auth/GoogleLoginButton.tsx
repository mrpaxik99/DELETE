import type { MouseEvent } from "react";
import type { GoogleLoginButtonProps } from "../../types/auth";
import { startGoogleOAuth } from "../../services/googleOAuth";
import { GoogleMark } from "./GoogleMark";

export function GoogleLoginButton({
  onClick,
  className = "",
}: GoogleLoginButtonProps) {
  const handleClick = (event: MouseEvent&lt;HTMLButtonElement&gt;) =&gt; {
    startGoogleOAuth();
    (onClick as unknown as (event: MouseEvent&lt;HTMLButtonElement&gt;) =&gt; void)(event);
  };

  return (
    &lt;button
      className={`google-login-button ${className}`.trim()}
      type="button"
      onClick={handleClick}
    &gt;
      &lt;GoogleMark /&gt;
      &lt;span&gt;Continue with Google&lt;/span&gt;
      &lt;span aria-hidden="true" className="button-arrow"&gt;
        →
      &lt;/span&gt;
    &lt;/button&gt;
  );
}