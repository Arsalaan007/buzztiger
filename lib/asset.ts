/** Prefix a public path with the deploy base path. In the relative-path preview build
 *  (NEXT_PUBLIC_PREVIEW=1) the base is worked out in the browser from window.__B. */
export const asset = (p: string) => {
  if (process.env.NEXT_PUBLIC_PREVIEW && typeof window !== "undefined") {
    const b = (window as unknown as { __B?: string }).__B || "/";
    return p.startsWith(b) ? p : b + p.replace(/^\//, "");
  }
  return (process.env.NEXT_PUBLIC_BASE_PATH || "") + p;
};

/** Page URL for hard navigation in the preview build. */
export const pageUrl = (href: string) => {
  const b = (typeof window !== "undefined" && (window as unknown as { __B?: string }).__B) || "/";
  const clean = href.replace(/^\//, "");
  return b + (clean === "" ? "index.html" : clean.replace(/\/?$/, "/") + "index.html");
};

/** Responsive sources: "-sm" (720px) for images wider than 760px, "-md" (1080px) for images wider than 1120px. */
export const srcset = (img: { src: string; w: number }) => {
  if (img.w <= 760) return undefined;
  const v = (s: string) => asset(img.src.replace(/\.webp$/, s + ".webp"));
  const parts = [`${v("-sm")} 720w`];
  if (img.w > 1120) parts.push(`${v("-md")} 1080w`);
  parts.push(`${asset(img.src)} ${img.w}w`);
  return parts.join(", ");
};
