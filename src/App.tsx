import GoogleLoginButton from "./components/auth/GoogleLoginButton";

function App() {
  return (
    <main className="page-shell">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <section className="signin-panel" aria-labelledby="signin-title">
        <a className="brand" href="/" aria-label="Aster home">
          <span className="brand-symbol" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </span>
          <span>Aster</span>
        </a>

        <div className="panel-content">
          <div className="eyebrow">
            <span className="status-dot" aria-hidden="true" />
            YOUR WORKSPACE AWAITS
          </div>
          <h1 id="signin-title">
            A clearer way
            <br />
            to <span>create.</span>
          </h1>
          <p className="intro">
            Sign in to pick up where inspiration left off. Your ideas, all in
            one place.
          </p>

          <div className="signin-actions">
            <GoogleLoginButton />
            <p className="terms">
              By continuing, you agree to our{" "}
              <a href="/terms">Terms of Service</a> and{" "}
              <a href="/privacy">Privacy Policy</a>.
            </p>
          </div>
        </div>

        <footer className="panel-footer">
          <span className="footer-note">
            <span className="footer-dot" aria-hidden="true" />
            Your creative space
          </span>
          <span>© 2026 Aster</span>
        </footer>
      </section>

      <aside className="visual-panel" aria-label="Abstract orbital artwork">
        <div className="visual-grid" aria-hidden="true" />
        <div className="orbit orbit-large" aria-hidden="true" />
        <div className="orbit orbit-small" aria-hidden="true" />
        <div className="orb" aria-hidden="true">
          <span className="orb-highlight" />
          <span className="orb-core" />
        </div>
        <div className="visual-caption">
          <span className="caption-index">01</span>
          <span className="caption-rule" />
          <span>Make room for what’s next</span>
        </div>
      </aside>
    </main>
  );
}

export default App;