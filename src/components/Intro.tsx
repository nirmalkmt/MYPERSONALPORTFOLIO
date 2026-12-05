import { useEffect, useState } from "react";
import { profile } from "../content";

export default function Intro() {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;

    if (reduce) {
      setGone(true);
      return;
    }

    root.classList.add("is-booting");

    const finish = window.setTimeout(() => {
      root.classList.remove("is-booting");
      root.classList.add("is-ready");
      window.dispatchEvent(new Event("portfolio:ready"));
    }, 1150);

    const remove = window.setTimeout(() => setGone(true), 2050);

    return () => {
      window.clearTimeout(finish);
      window.clearTimeout(remove);
      root.classList.remove("is-booting");
    };
  }, []);

  if (gone) return null;

  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-mark">{profile.initials}</div>
      <div className="intro-line">
        <span />
      </div>
      <div className="intro-label">
        {profile.eyebrow} — {profile.year}
      </div>
    </div>
  );
}
