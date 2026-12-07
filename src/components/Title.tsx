import type { Title as T } from "../data/services";

/** Renders { a: "white", b: "lime", br } headings */
export function Title({ t }: { t: T }) {
  return <>{t.a}{t.br ? <br /> : t.a && t.b ? " " : ""}{t.b && <span className="lime">{t.b}</span>}</>;
}
