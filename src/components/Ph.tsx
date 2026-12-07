import type { CSSProperties } from "react";

/** Dashed image/video placeholder. Swap for a real <img> when the photo is ready. */
export function Ph({ label, video, className = "", style }: { label: string; video?: boolean; className?: string; style?: CSSProperties }) {
  return <div className={`ph ${video ? "video" : ""} ${className}`} data-label={label} style={style} role="img" aria-label={`Placeholder: ${label}`} />;
}
