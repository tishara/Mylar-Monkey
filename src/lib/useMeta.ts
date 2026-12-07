import { useEffect } from "react";

/** Sets the page <title> and meta description */
export function useMeta(title: string, desc?: string) {
  useEffect(() => {
    document.title = title;
    if (desc) document.querySelector('meta[name="description"]')?.setAttribute("content", desc);
  }, [title, desc]);
}
