import { profile, heroMeta } from "../content";
import { d } from "../lib/style";
import { useMagnetic } from "../hooks";

export default function Hero() {
  const primary = useMagnetic<HTMLAnchorElement>(0.22);

  return (
    <section id="top" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-orb" aria-hidden="true">
        <span className="orb-core" />
        <span className="orb-ring" />
        <span className="orb-ring orb-ring--2" />
      </div>

      <div className="hero-grid wrap">
        <p className="eyebrow" data-reveal style={d(120)}>
          <span className="eyebrow-num">{profile.initials}</span>
          <span className="eyebrow-rule" />
          <span>
            Portfolio — {profile.year}
          </span>
        </p>

        <h1 className="hero-name">
          <span className="hero-line" data-reveal style={d(200)}>
            {profile.firstName}
          </span>
          <span className="hero-line hero-line--two" data-reveal style={d(320)}>
            {profile.lastName}
          </span>
        </h1>

        <ul className="hero-roles" data-reveal style={d(430)}>
          {profile.roles.map((role) => (
            <li key={role}>{role}</li>
          ))}
        </ul>

        <p className="hero-lede" data-reveal style={d(520)}>
          {profile.lede}
        </p>

        <div className="hero-actions" data-reveal style={d(620)}>
          <a ref={primary} className="btn btn--gold" href="#work">
            View the work
            <svg viewBox="0 0 20 20" aria-hidden="true" width="14" height="14">
              <path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </a>
          <a className="btn btn--ghost" href="#contact">
            Get in touch
          </a>
        </div>

        <dl className="hero-foot" data-reveal style={d(760)}>
          {heroMeta.map((item) => (
            <div key={item.label} className="hero-meta">
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="hero-seal" aria-hidden="true">
        <svg viewBox="0 0 132 132" className="seal-ring">
          <defs>
            <path
              id="seal-path"
              d="M66,66 m-49,0 a49,49 0 1,1 98,0 a49,49 0 1,1 -98,0"
            />
          </defs>
          <text fontSize="7" letterSpacing="3.4" fill="currentColor">
            <textPath href="#seal-path" startOffset="0">
              DATA · MACHINE LEARNING · GENERATIVE AI ·
            </textPath>
          </text>
        </svg>
        <span className="seal-core">{profile.initials}</span>
      </div>
    </section>
  );
}
