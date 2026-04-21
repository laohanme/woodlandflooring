"use client";

import { motion } from "framer-motion";
import type { HeroContent, CtaButton } from "../lib/content";
import Image from "next/image";
import Link from "next/link";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, ease, delay },
});

const fadeIn = (delay = 0) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 1.1, ease, delay },
});

function CtaLink({ cta, size = "md" }: { cta: CtaButton; size?: "md" | "lg" }) {
  const base = "inline-flex items-center rounded-full text-sm font-medium transition";
  const height = size === "lg" ? "h-12 px-7" : "h-11 px-5";
  const variant =
    cta.variant === "primary"
      ? "bg-espresso text-ivory shadow-[0_0_0_1px_var(--walnut)] hover:bg-walnut"
      : "border border-warm-border bg-ivory text-espresso hover:border-tan";
  return (
    <Link
      href={cta.href}
      className={`${base} ${height} ${variant}`}
      {...(cta.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {cta.label}
    </Link>
  );
}

export function HeroMotion({ data }: { data: HeroContent }) {
  return (
    <section id="top" className="relative overflow-hidden">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.06, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease }}
      >
        <Image
          src="/woodland_landing.png"
          alt=""
          fill
          priority
          className="object-cover object-center"
          aria-hidden
        />
      </motion.div>

      <motion.div
        className="absolute inset-0 bg-parchment/20"
        {...fadeIn(0.2)}
        aria-hidden
      />

      <div className="relative mx-auto grid w-full max-w-6xl gap-16 px-6 pt-20 pb-28 md:grid-cols-[1.1fr_0.9fr] md:items-center md:pt-28 md:pb-36">
        <div>
          <motion.h1
            className="mb-6 font-serif text-5xl font-medium leading-[1.08] tracking-tight text-walnut md:text-6xl lg:text-[4.25rem]"
            {...fadeUp(0.35)}
          >
            {data.headline.lead}
            <span className="italic text-white">{data.headline.accent}</span>
            {data.headline.trail}
          </motion.h1>

          <motion.p
            className="inline-flex items-center gap-2 rounded-full border border-warm-border bg-ivory/80 px-3.5 py-1.5 text-xs uppercase tracking-[0.14em] text-chestnut"
            {...fadeUp(0.5)}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-tan" />
            {data.eyebrow}
          </motion.p>

          <motion.p
            className="mt-7 max-w-xl text-lg leading-relaxed"
            {...fadeUp(0.6)}
          >
            {data.body}
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap items-center gap-4"
            {...fadeUp(0.72)}
          >
            {data.ctas.map((cta) => (
              <CtaLink key={cta.href + cta.label} cta={cta} size="lg" />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
