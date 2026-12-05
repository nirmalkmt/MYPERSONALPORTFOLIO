import { useEffect, useRef } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Reveals `[data-reveal]` elements as they enter the viewport.
 *
 * Deliberately measured from layout rather than IntersectionObserver: the
 * observer can be suppressed in occluded/background windows, which would leave
 * the page blank. A failsafe pass guarantees content is never stuck hidden.
 */
export function useReveal() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    if (nodes.length === 0) return;
    if (reducedMotion()) {
      nodes.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const booting = document.documentElement.classList.contains("is-booting");
    let pending = nodes;
    let frame = 0;

    const stop = () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("portfolio:ready", onScroll);
      cancelAnimationFrame(frame);
    };

    function onScroll() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(reveal);
    }

    function reveal() {
      const limit = window.innerHeight * 0.94;
      pending = pending.filter((el) => {
        const rect = el.getBoundingClientRect();
        const visible = rect.top < limit && rect.bottom > -40;
        if (visible) el.classList.add("is-in");
        return !visible;
      });
      if (pending.length === 0) stop();
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    if (booting) {
      // Let the intro curtain finish before the hero's staggered entrance.
      window.addEventListener("portfolio:ready", onScroll, { once: true });
    } else {
      reveal();
    }

    // Failsafe for windows that suppress scroll/rAF work entirely.
    const failsafe = window.setTimeout(() => {
      pending.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-in");
      });
    }, 2400);

    // Self-healing: some surfaces (occluded windows, automation panes) freeze
    // the animation clock, leaving transitions at their start value. If a
    // revealed element is still invisible after it should have finished,
    // drop motion entirely rather than leave the page blank.
    const guard = window.setTimeout(() => {
      const sample = nodes.find((el) => el.classList.contains("is-in"));
      if (sample && Number(getComputedStyle(sample).opacity) < 0.05) {
        document.documentElement.classList.add("motion-off");
      }
    }, 2800);

    return () => {
      stop();
      window.clearTimeout(failsafe);
      window.clearTimeout(guard);
    };
  }, []);
}

/** Subtle magnetic pull toward the pointer for primary actions. */
export function useMagnetic<T extends HTMLElement>(strength = 0.18) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches) return;

    let frame = 0;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = el.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * strength;
      const y = (event.clientY - rect.top - rect.height / 2) * strength;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      });
    };

    const onLeave = () => {
      cancelAnimationFrame(frame);
      el.style.transform = "";
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, [strength]);

  return ref;
}

/** Tracks the pointer inside a card so the spotlight follows it. */
export function spotlight(event: ReactPointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  el.style.setProperty("--my", `${event.clientY - rect.top}px`);
}
