import { useEffect } from "react";

const DEFAULT_DESCRIPTION =
  "HB — The Build Lab. Harsh Bhushan, full stack developer and CSE student at KIIT. Think. Engineer. Build. Repeat.";

export function PageMeta({ title, description }) {
  useEffect(() => {
    document.title = title ? `${title} — HB Build Lab` : "HB — THE BUILD LAB";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", description || DEFAULT_DESCRIPTION);
  }, [title, description]);

  return null;
}
