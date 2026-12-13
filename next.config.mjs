/** Static export: deploy the `out/` folder to any host (Hostinger, Pages, Netlify). */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
export default {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
  reactStrictMode: true,
};
