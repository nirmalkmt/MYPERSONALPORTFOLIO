import type { CSSProperties } from "react";

/** Stagger helper for the `data-reveal` transition delay. */
export const d = (ms: number): CSSProperties => ({ "--d": `${ms}ms` }) as CSSProperties;
