"use client";
/* Mobile / tablet: masonry grid, every image at its natural aspect ratio (no crop, no bars). */
import { motion } from "framer-motion";
import { asset, srcset } from "@/lib/asset";
import type { WorkItem } from "@/lib/data";

export default function WorkMasonry({ items }: { items: WorkItem[] }) {
  return (
    <div className="wm wrap">
      {items.map((it, k) => (
        <motion.figure
          key={it.src}
          className="wm-item"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: (k % 3) * 0.06 }}
        >
          <img src={asset(it.src)} srcSet={srcset(it)} sizes="(max-width: 600px) 46vw, 31vw" alt={it.t} width={it.w} height={it.h} loading="lazy" />
          <figcaption>{it.t}</figcaption>
        </motion.figure>
      ))}
    </div>
  );
}
