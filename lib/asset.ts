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
