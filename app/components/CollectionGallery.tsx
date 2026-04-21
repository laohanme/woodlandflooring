"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import type { CollectionsContent } from "../lib/content";

export function CollectionGallery({ data }: { data: CollectionsContent }) {
  const [gallery, setGallery] = useState<{
    name: string;
    images: string[];
  } | null>(null);
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <>
      <div className="flex flex-wrap justify-center gap-5">
        {data.items.map((c) => (
          <article
            key={c.name}
            className={`group min-w-0 w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.9375rem)] overflow-hidden rounded-2xl border border-cream-border bg-ivory transition hover:border-tan${c.gallery ? " cursor-pointer" : ""}`}
            onClick={
              c.gallery
                ? () => setGallery({ name: c.name, images: c.gallery! })
                : undefined
            }
          >
            <div className="relative aspect-square overflow-hidden">
              {c.image ? (
                <Image
                  src={c.image}
                  alt={c.name}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition group-hover:scale-[1.03]"
                />
              ) : (
                <div
                  className="h-full w-full"
                  style={{ background: c.pattern }}
                  aria-hidden
                />
              )}
            </div>
            <div className="p-5">
              <h3 className="font-serif text-lg font-medium text-espresso">
                {c.name}
              </h3>
              <p className="mt-1 text-sm text-olive-gray">{c.detail}</p>
              {c.gallery && (
                <div className="mt-3 flex items-center gap-2">
                  <motion.span
                    className="flex h-5 w-5 items-center justify-center rounded-full bg-tan/20"
                    animate={{ scale: [1, 1.35, 1] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <span className="h-2 w-2 rounded-full bg-tan" />
                  </motion.span>
                  <motion.p
                    className="text-xs font-medium text-tan"
                    animate={{ x: [0, 3, 0] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                  >
                    Tap to view {c.gallery.length} colours
                  </motion.p>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Gallery modal */}
      {gallery && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-walnut/80 p-4 backdrop-blur-sm"
          onClick={() => setGallery(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[1.75rem] border border-warm-border bg-ivory p-6 shadow-[0_40px_80px_-20px_rgba(42,22,8,0.6)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-serif text-2xl font-medium text-espresso">
                {gallery.name}
              </h3>
              <button
                onClick={() => setGallery(null)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-warm-border text-olive-gray transition hover:border-tan hover:text-espresso"
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {gallery.images.map((src, i) => (
                <button
                  key={src}
                  className="group/thumb relative aspect-square overflow-hidden rounded-xl border border-cream-border transition hover:border-tan focus:outline-none"
                  onClick={() => setLightbox(src)}
                  aria-label={`View ${gallery.name} colour ${i + 1} full size`}
                >
                  <Image
                    src={src}
                    alt={`${gallery.name} colour ${i + 1}`}
                    fill
                    sizes="(min-width: 640px) 33vw, 50vw"
                    className="object-cover transition group-hover/thumb:scale-[1.04]"
                  />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 transition group-hover/thumb:opacity-100">
                    <span className="rounded-full bg-walnut/70 px-3 py-1 text-xs text-ivory backdrop-blur-sm">
                      expand
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Lightbox — full image within dialog */}
      {lightbox && (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center bg-walnut/90 p-4 backdrop-blur-md"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-warm-border/40 bg-ivory/10 text-ivory transition hover:bg-ivory/20"
            aria-label="Close"
          >
            ✕
          </button>
          <div
            className="relative h-full max-h-[85vh] w-full max-w-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightbox}
              alt="Full size view"
              fill
              sizes="(min-width: 1024px) 75vw, 95vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
