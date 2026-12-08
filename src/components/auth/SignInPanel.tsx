import { GoogleLoginButton } from "./GoogleLoginButton";

export function SignInPanel() {
  return (
    <main className="page-shell">
      <div aria-hidden="true" className="ambient ambient-one" />
      <div aria-hidden="true" className="ambient ambient-two" />

      <section aria-labelledby="welcome-title" className="signin-panel">
        <div className="brand">
          <span aria-hidden="true" className="brand-symbol">
            <span />
            <span />
            <span />
            <span />
          </span>
          <span>northstar</span>
        </div>

        <div className="panel-content">
          <div className="eyebrow">
            <span className="status-dot" />
            YOUR WORKSPACE, REIMAGINED
          </div>

          <h1 id="welcome-title">
            Good ideas
            <br />
            start <span>here.</span>
          </h1>
          <p className="intro">
            Sign in to pick up where you left off and make room for what’s next.
          </p>

          <div className="signin-actions">
            <GoogleLoginButton />
            <p className="terms">
              By continuing, you agree to our <a href="#terms">Terms</a> and{" "}
              <a href="#privacy">Privacy Policy</a>.
            </p>
          </div>
        </div>

        <footer className="panel-footer">
          <span>© 2026 Northstar Studio</span>
          <span className="footer-note">
            <span className="footer-dot" />
            Thoughtfully made for you
          </span>
        </footer>
      </section>

      <aside aria-hidden="true" className="visual-panel">
        <div className="visual-grid" />
        <div className="orbit orbit-large" />
        <div className="orbit orbit-small" />
        <div className="orb">
          <div className="orb-highlight" />
          <div className="orb-core" />
        </div>
        <div className="visual-caption">
          <span className="caption-index">01 / 04</span>
          <span className="caption-rule" />
          <span>Make space for better work.</span>
        </div>
      </aside>
    </main>
  );
}