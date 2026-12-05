import { useEffect, useState } from "react";
import { profile } from "../content";

const links = [
  { id: "profile", label: "Profile" },
  { id: "expertise", label: "Expertise" },
  { id: "work", label: "Work" },
  { id: "approach", label: "Approach" },
  { id: "toolkit", label: "Toolkit" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = [...links.map((link) => link.id), "contact"];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    let frame = 0;

    const update = () => {
      const probe = window.innerHeight * 0.38;
      const current = sections.find((section) => {
        const rect = section.getBoundingClientRect();
        return rect.top <= probe && rect.bottom > probe;
      });
      setActive(current ? current.id : "");
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("menu-open");
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className={`nav ${scrolled ? "is-scrolled" : ""}`}>
        <div className="nav-inner wrap">
          <a href="#top" className="brand" aria-label={`${profile.name} — back to top`}>
            <span className="brand-mark">{profile.initials}</span>
            <span className="brand-text">
              <span className="brand-name">{profile.name}</span>
              <span className="brand-sub">Data · ML · GenAI</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={active === link.id ? "is-active" : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav-cta">
            <a className="btn btn--ghost btn--sm" href="#contact">
              Get in touch
            </a>
          </div>

          <button
            type="button"
            className={`burger ${open ? "is-open" : ""}`}
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div id="site-menu" className={`menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <nav className="menu-inner" aria-label="Mobile">
          {[...links, { id: "contact", label: "Contact" }].map((link, index) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={close}
              tabIndex={open ? 0 : -1}
              style={{ transitionDelay: open ? `${120 + index * 60}ms` : "0ms" }}
            >
              <span className="menu-num">{String(index + 1).padStart(2, "0")}</span>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="menu-foot">
          <a href={`mailto:${profile.email}`} tabIndex={open ? 0 : -1} onClick={close}>
            {profile.email}
          </a>
          <p>Portfolio — {profile.year}</p>
        </div>
      </div>
    </>
  );
}
