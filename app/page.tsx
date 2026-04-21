import Image from "next/image";
import Link from "next/link";
import { CollectionGallery } from "./components/CollectionGallery";
import { HeroMotion } from "./components/HeroMotion";
import { Reveal, StaggerParent, StaggerChild } from "./components/ScrollMotion";
import {
  getHomeContent,
  type CollectionsContent,
  type ContactContent,
  type CtaButton,
  type FooterContent,
  type HeroContent,
  type NavContent,
  type ProcessContent,
  type ServicesContent,
  type SocialLink,
  type Stat,
  type TestimonialContent,
  type WhatsAppContent,
} from "./lib/content";

export const dynamic = "force-static";
export const revalidate = false;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "Woodland Flooring Company",
  description:
    "Supplier and installer of SPC click-lock and luxury rigid core vinyl flooring in Kuching, Sarawak. Waterproof, termite proof, scratch resistant.",
  url: "https://woodlandflooring.com.my",
  telephone: "+60178599926",
  email: "woodlandflooring@hotmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Lot 2414 & Lot 2415, Batu Kitang Light Industrial Park, Jalan Batu Kitang",
    addressLocality: "Kuching",
    addressRegion: "Sarawak",
    postalCode: "93250",
    addressCountry: "MY",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 1.5241,
    longitude: 110.3453,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:30",
      closes: "17:00",
    },
  ],
  sameAs: [
    "https://www.facebook.com/woodlandflooringcompany",
    "https://www.instagram.com/woodlandflooringcompany/",
    "https://shopee.com.my/woodlandflooring",
  ],
  image: "https://woodlandflooring.com.my/woodland_landing.png",
  priceRange: "RM",
  currenciesAccepted: "MYR",
  paymentAccepted: "Cash, Bank Transfer",
  areaServed: {
    "@type": "State",
    name: "Sarawak",
  },
};

export default async function Home() {
  const content = await getHomeContent();

  return (
    <div className="flex flex-col flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteNav data={content.nav} />
      <main className="flex-1">
        <HeroMotion data={content.hero} />
        <Stats items={content.stats} />
        <Services data={content.services} />
        <Process data={content.process} />
        <Collections data={content.collections} />
        <Testimonial data={content.testimonial} />
        <ContactCTA data={content.contact} />
      </main>
      <Footer data={content.footer} />
      <WhatsAppFab data={content.whatsapp} />
    </div>
  );
}

function CtaLink({ cta, size = "md" }: { cta: CtaButton; size?: "md" | "lg" }) {
  const base =
    "inline-flex items-center rounded-full text-sm font-medium transition";
  const height = size === "lg" ? "h-12 px-7" : "h-11 px-5";
  const variant =
    cta.variant === "primary"
      ? "bg-espresso text-ivory shadow-[0_0_0_1px_var(--walnut)] hover:bg-walnut"
      : "border border-warm-border bg-ivory text-espresso hover:border-tan";
  return (
    <Link
      href={cta.href}
      className={`${base} ${height} ${variant}`}
      {...(cta.external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
    >
      {cta.label}
    </Link>
  );
}

function SiteNav({ data }: { data: NavContent }) {
  return (
    <header className="sticky top-0 z-40 border-b border-cream-border bg-parchment/85 backdrop-blur">
      <div className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-6">
        <Link href={data.brand.href} className="flex items-center gap-3">
          <Image
            src={data.brand.logoSrc}
            alt={`${data.brand.name}${data.brand.accent}`}
            width={56}
            height={56}
            className="h-12 w-12 rounded-lg object-cover"
            priority
          />
        </Link>
        <nav className="hidden items-center gap-9 text-sm text-olive-gray md:flex">
          {data.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition hover:text-espresso"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <CtaLink cta={data.cta} />
      </div>
    </header>
  );
}


function Stats({ items }: { items: Stat[] }) {
  return (
    <section className="border-y border-cream-border bg-ivory">
      <StaggerParent className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 px-6 py-14 md:grid-cols-3">
        {items.map((s) => (
          <StaggerChild key={s.label}>
            <div className="flex flex-col items-start gap-1">
              <span className="font-serif text-5xl font-medium text-espresso">
                {s.figure}
              </span>
              <span className="text-sm uppercase tracking-[0.14em] text-stone-gray">
                {s.label}
              </span>
            </div>
          </StaggerChild>
        ))}
      </StaggerParent>
    </section>
  );
}

function Services({ data }: { data: ServicesContent }) {
  return (
    <section id="services" className="scroll-mt-24 py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <Reveal className="mb-16 max-w-2xl">
          <p className="mb-4 text-xs uppercase tracking-[0.18em] text-tan">
            {data.eyebrow}
          </p>
          <h2 className="font-serif text-4xl font-medium leading-[1.15] tracking-tight text-walnut md:text-5xl">
            {data.title}
          </h2>
          <p className="mt-5 text-lg text-olive-gray">{data.body}</p>
        </Reveal>

        <StaggerParent className="grid gap-5 md:grid-cols-2">
          {data.items.map((service, i) => (
            <StaggerChild key={service.title}>
              <article className="group rounded-2xl border border-cream-border bg-ivory p-8 transition hover:border-tan">
                <div className="mb-6 flex items-center justify-between">
                  <span className="font-serif text-sm text-stone-gray">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="h-px w-16 bg-warm-border transition group-hover:bg-tan" />
                </div>
                <h3 className="font-serif text-2xl font-medium text-espresso">
                  {service.title}
                </h3>
                <p className="mt-4 leading-relaxed text-olive-gray">
                  {service.body}
                </p>
              </article>
            </StaggerChild>
          ))}
        </StaggerParent>
      </div>
    </section>
  );
}

function Process({ data }: { data: ProcessContent }) {
  return (
    <section id="process" className="scroll-mt-24 bg-walnut py-28 text-ivory">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid gap-12 md:grid-cols-[1fr_1.2fr] md:gap-20">
          <Reveal>
            <p className="mb-4 text-xs uppercase tracking-[0.18em] text-camel">
              {data.eyebrow}
            </p>
            <h2 className="font-serif text-4xl font-medium leading-[1.15] tracking-tight text-ivory md:text-5xl">
              {data.title}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-warm-silver">
              {data.body}
            </p>
          </Reveal>

          <StaggerParent className="space-y-8 border-l border-chestnut pl-8" as="ol">
            {data.steps.map((s) => (
              <StaggerChild key={s.step} as="li" className="relative">
                <span className="absolute -left-[41px] flex h-6 w-6 items-center justify-center rounded-full border border-camel bg-walnut font-serif text-[11px] text-camel">
                  ·
                </span>
                <p className="font-serif text-sm text-camel">{s.step}</p>
                <h3 className="mt-1 font-serif text-2xl font-medium text-ivory">
                  {s.title}
                </h3>
                <p className="mt-2 text-warm-silver">{s.body}</p>
              </StaggerChild>
            ))}
          </StaggerParent>
        </div>
      </div>
    </section>
  );
}

function Collections({ data }: { data: CollectionsContent }) {
  return (
    <section id="collections" className="scroll-mt-24 py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <Reveal className="mb-14 flex items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs uppercase tracking-[0.18em] text-tan">
              {data.eyebrow}
            </p>
            <h2 className="font-serif text-4xl font-medium leading-[1.15] tracking-tight text-walnut md:text-5xl">
              {data.title}
            </h2>
          </div>
          <Link
            href={data.sampleCta.href}
            className="hidden shrink-0 text-sm text-chestnut underline-offset-4 transition hover:text-tan hover:underline md:inline"
          >
            {data.sampleCta.label}
          </Link>
        </Reveal>

        <CollectionGallery data={data} />
      </div>
    </section>
  );
}

function Testimonial({ data }: { data: TestimonialContent }) {
  return (
    <section className="bg-sand/60 py-24">
      <Reveal className="mx-auto w-full max-w-4xl px-6 text-center">
        <p className="text-xs uppercase tracking-[0.18em] text-chestnut">
          {data.eyebrow}
        </p>
        <blockquote className="mt-8 font-serif text-3xl font-medium leading-[1.3] tracking-tight text-walnut md:text-4xl">
          &ldquo;{data.quote}&rdquo;
        </blockquote>
        <footer className="mt-8 text-sm text-olive-gray">
          {data.attribution}
        </footer>
      </Reveal>
    </section>
  );
}

function ContactCTA({ data }: { data: ContactContent }) {
  return (
    <section id="contact" className="scroll-mt-24 py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <Reveal>
        <div className="overflow-hidden rounded-[2rem] border border-warm-border bg-ivory">
          <div className="grid md:grid-cols-[1.1fr_0.9fr]">
            <div className="p-10 md:p-14">
              <h2 className="font-serif text-4xl font-medium leading-[1.15] tracking-tight text-walnut md:text-5xl">
                {data.title}
              </h2>
              <p className="mt-5 max-w-lg text-lg text-olive-gray">
                {data.body}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href={data.phone.href}
                  className="inline-flex h-12 items-center rounded-full bg-espresso px-7 text-sm font-medium text-ivory transition hover:bg-walnut"
                >
                  {data.phone.display}
                </Link>
                <Link
                  href={data.email.href}
                  className="inline-flex h-12 items-center rounded-full border border-warm-border px-7 text-sm font-medium text-espresso transition hover:border-tan"
                >
                  {data.email.display}
                </Link>
              </div>
              <dl className="mt-10 grid grid-cols-2 gap-6 text-sm">
                <div>
                  <dt className="uppercase tracking-[0.14em] text-stone-gray">
                    Address
                  </dt>
                  <dd className="mt-1 text-espresso">
                    {data.address.map((line, i) => (
                      <span key={line}>
                        {line}
                        {i < data.address.length - 1 && <br />}
                      </span>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt className="uppercase tracking-[0.14em] text-stone-gray">
                    Hours
                  </dt>
                  <dd className="mt-1 text-espresso">
                    {data.hours.map((line, i) => (
                      <span key={line}>
                        {line}
                        {i < data.hours.length - 1 && <br />}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
            <div className="herringbone min-h-[280px]" aria-hidden />
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}

function SocialIcon({ icon }: { icon: SocialLink["icon"] }) {
  if (icon === "shopee")
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-5 w-5"
        aria-hidden
      >
        <path d="M15.9414 17.9633c.229-1.879-.981-3.077-4.1758-4.0969-1.548-.528-2.277-1.22-2.26-2.1719.065-1.056 1.048-1.825 2.352-1.85a5.2898 5.2898 0 0 1 2.8838.89c.116.072.197.06.263-.039.09-.145.315-.494.39-.62.051-.081.061-.187-.068-.281-.185-.1369-.704-.4149-.983-.5319a6.4697 6.4697 0 0 0-2.5118-.514c-1.909.008-3.4129 1.215-3.5389 2.826-.082 1.1629.494 2.1078 1.73 2.8278.262.152 1.6799.716 2.2438.892 1.774.552 2.695 1.5419 2.478 2.6969-.197 1.047-1.299 1.7239-2.818 1.7439-1.2039-.046-2.2878-.537-3.1278-1.19l-.141-.11c-.104-.08-.218-.075-.287.03-.05.077-.376.547-.458.67-.077.108-.035.168.045.234.35.293.817.613 1.134.775a6.7097 6.7097 0 0 0 2.8289.727 4.9048 4.9048 0 0 0 2.0759-.354c1.095-.465 1.8029-1.394 1.9449-2.554zM11.9986 1.4009c-2.068 0-3.7539 1.95-3.8329 4.3899h7.6657c-.08-2.44-1.765-4.3899-3.8328-4.3899zm7.8516 22.5981-.08.001-15.7843-.002c-1.074-.04-1.863-.91-1.971-1.991l-.01-.195L1.298 6.2858a.459.459 0 0 1 .45-.494h4.9748C6.8448 2.568 9.1607 0 11.9996 0c2.8388 0 5.1537 2.5689 5.2757 5.7898h4.9678a.459.459 0 0 1 .458.483l-.773 15.5883-.007.131c-.094 1.094-.979 1.9769-2.0709 2.0059z" />
      </svg>
    );
  if (icon === "facebook")
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-5 w-5"
        aria-hidden
      >
        <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.235 2.686.235v2.97h-1.513c-1.491 0-1.956.93-1.956 1.885v2.27h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
      </svg>
    );
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5"
      aria-hidden
    >
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function Footer({ data }: { data: FooterContent }) {
  return (
    <footer className="border-t border-cream-border bg-parchment">
      <div className="mx-auto w-full max-w-6xl px-6 py-10">
        <div className="flex flex-col items-center gap-5">
          <div className="flex items-center gap-3">
            {data.socials.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-warm-border text-olive-gray transition hover:border-tan hover:text-espresso"
              >
                <SocialIcon icon={s.icon} />
              </Link>
            ))}
          </div>
          <p className="text-xs text-stone-gray">
            © {new Date().getFullYear()} {data.brand} · {data.legal}
          </p>
        </div>
      </div>
    </footer>
  );
}

function WhatsAppFab({ data }: { data: WhatsAppContent }) {
  const href = `https://wa.me/${data.phone}?text=${encodeURIComponent(data.message)}`;
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={data.ariaLabel}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_-8px_rgba(37,211,102,0.55),0_0_0_1px_rgba(0,0,0,0.05)] transition hover:scale-105 hover:bg-[#1ebe5b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-parchment md:bottom-8 md:right-8 md:h-16 md:w-16"
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        className="h-7 w-7 md:h-8 md:w-8"
        fill="currentColor"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
      </svg>
    </Link>
  );
}
