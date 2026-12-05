import { useEffect, useState } from "react";
import { profile } from "../content";
import { d } from "../lib/style";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2400);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="contact-glow" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-reveal>
          <span className="eyebrow-num">06</span>
          <span className="eyebrow-rule" />
          <span>Contact</span>
        </p>

        <div className="contact-grid">
          <div>
            <h2 className="h-xl" data-reveal style={d(80)}>
              Let’s build something worth <em>measuring</em>.
            </h2>
            <p className="contact-sub" data-reveal style={d(180)}>
              Open to roles and collaborations across analytics, machine learning and applied
              generative AI. Email is the fastest way to reach me.
            </p>

            <a className="contact-mail" href={`mailto:${profile.email}`} data-reveal style={d(260)}>
              <span>{profile.email}</span>
              <svg viewBox="0 0 24 24" aria-hidden="true" width="20" height="20">
                <path
                  d="M5 12h13M12.5 5.5L19 12l-6.5 6.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

            <div className="contact-actions" data-reveal style={d(340)}>
              <button type="button" className="btn btn--gold" onClick={copy}>
                {copied ? "Copied to clipboard" : "Copy email address"}
              </button>
              {profile.socials.map((social) => (
                <a
                  key={social.label}
                  className="btn btn--ghost"
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <aside className="contact-aside" data-reveal style={d(220)}>
            <div className="contact-detail">
              <span className="detail-label">Direct</span>
              <span className="detail-value">{profile.email}</span>
            </div>
            <div className="contact-detail">
              <span className="detail-label">Roles</span>
              <span className="detail-value">{profile.roles.join(" · ")}</span>
            </div>
            <div className="contact-detail">
              <span className="detail-label">Focus</span>
              <span className="detail-value">Analytics · Applied ML · LLM products</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
