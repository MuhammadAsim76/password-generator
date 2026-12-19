import Icon from "./Icon.jsx";

function SiteHeader({ repoUrl, theme, onThemeToggle }) {
  const navLinks = [
    { href: "#generator", label: "Generator" },
    { href: "#how-it-works", label: "How it works" },
    { href: "#security", label: "Security" },
    ...(repoUrl ? [{ href: repoUrl, label: "Source", external: true }] : []),
  ];

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="brand f-serif" href="#top" aria-label="Passage home">
          Passage<span>.</span>
        </a>

        <nav className="site-nav" aria-label="Primary">
          {navLinks.map(({ href, label, external }) => (
            <a
              key={label}
              href={href}
              {...(external
                ? { target: "_blank", rel: "noreferrer noopener" }
                : {})}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <button
            className="theme-toggle"
            type="button"
            onClick={onThemeToggle}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            <Icon name={theme === "dark" ? "sun" : "moon"} size={16} />
            <span>{theme === "dark" ? "Light" : "Dark"}</span>
          </button>
          {repoUrl ? (
            <a
              className="pill"
              href={repoUrl}
              target="_blank"
              rel="noreferrer noopener"
            >
              View on GitHub
            </a>
          ) : (
            <span className="pill pill--static">
              <span className="dot" aria-hidden="true" />
              Local only
            </span>
          )}
        </div>
      </div>
    </header>
  );
}

export default SiteHeader;
