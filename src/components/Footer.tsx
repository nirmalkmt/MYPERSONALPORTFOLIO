import { profile } from "../content";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <a className="brand brand--footer" href="#top" aria-label="Back to top">
          <span className="brand-mark">{profile.initials}</span>
          <span className="brand-text">
            <span className="brand-name">{profile.name}</span>
            <span className="brand-sub">{profile.footerLine}</span>
          </span>
        </a>

        <nav className="footer-nav" aria-label="Footer">
          <a href="#profile">Profile</a>
          <a href="#expertise">Expertise</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="footer-end">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <a href="#top" className="to-top">
            Back to top
            <svg viewBox="0 0 20 20" width="12" height="12" aria-hidden="true">
              <path
                d="M10 16V5M5.5 9.5L10 5l4.5 4.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
