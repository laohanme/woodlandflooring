import { cache } from "react";

export type NavLink = { label: string; href: string };

export type CtaButton = {
  label: string;
  href: string;
  variant: "primary" | "secondary";
  external?: boolean;
};

export type HeroBadge = {
  heading: string;
  overline: string;
  body: string;
};

export type HeroContent = {
  eyebrow: string;
  headline: { lead: string; accent: string; trail: string };
  body: string;
  ctas: CtaButton[];
  plank: { label: string; sub: string };
  badge: HeroBadge;
};

export type Stat = { figure: string; label: string };

export type Service = { title: string; body: string };

export type ServicesContent = {
  eyebrow: string;
  title: string;
  body: string;
  items: Service[];
};

export type ProcessStep = { step: string; title: string; body: string };

export type ProcessContent = {
  eyebrow: string;
  title: string;
  body: string;
  steps: ProcessStep[];
};

export type Collection = {
  name: string;
  detail: string;
  pattern: string;
  image?: string;
  gallery?: string[];
};

export type CollectionsContent = {
  eyebrow: string;
  title: string;
  sampleCta: { label: string; href: string };
  items: Collection[];
};

export type TestimonialContent = {
  eyebrow: string;
  quote: string;
  attribution: string;
};

export type ContactContent = {
  title: string;
  body: string;
  phone: { display: string; href: string };
  email: { display: string; href: string };
  address: string[];
  hours: string[];
};

export type NavContent = {
  brand: { name: string; accent: string; href: string; logoSrc: string };
  links: NavLink[];
  cta: CtaButton;
};

export type SocialLink = {
  label: string;
  href: string;
  icon: "shopee" | "facebook" | "instagram";
};

export type FooterContent = {
  brand: string;
  logoSrc: string;
  legal: string;
  socials: SocialLink[];
};

export type WhatsAppContent = {
  phone: string;
  message: string;
  ariaLabel: string;
};

export type HomeContent = {
  nav: NavContent;
  hero: HeroContent;
  stats: Stat[];
  services: ServicesContent;
  process: ProcessContent;
  collections: CollectionsContent;
  testimonial: TestimonialContent;
  contact: ContactContent;
  footer: FooterContent;
  whatsapp: WhatsAppContent;
};

const LOGO_SRC = "/woodland flooring logo full version.jpg";

export const getHomeContent = cache(async (): Promise<HomeContent> => {
  return {
    nav: {
      brand: {
        name: "Woodland",
        accent: " Flooring",
        href: "#top",
        logoSrc: LOGO_SRC,
      },
      links: [
        { label: "Products", href: "#collections" },
        { label: "Services", href: "#services" },
        { label: "Process", href: "#process" },
        { label: "Contact", href: "#contact" },
      ],
      cta: { label: "Contact Us", href: "#contact", variant: "primary" },
    },
    hero: {
      eyebrow: "RCF| SPC | ACCESSORIES",
      headline: {
        lead: "Life starts from a",
        accent: ' "Foundation" ',
        trail: "",
      },
      body: "Woodland Flooring Company supplies and installs SPC click-lock, luxury rigid core, and self-adhesive vinyl flooring across Sarawak. Every plank is waterproof, termite proof, and scratch resistant — engineered for humid climates, heavy foot traffic, and homes that actually get lived in.",
      ctas: [
        {
          label: "Get a quote",
          href: "#contact",
          variant: "primary",
        },
        {
          label: "Browse products",
          href: "#collections",
          variant: "secondary",
        },
      ],
      plank: {
        label: "SPC Click Lock · 4.2mm",
        sub: "100% waterproof, termite proof",
      },
      badge: {
        heading: "100%",
        overline: "Waterproof SPC",
        body: "Termite proof, scratch resistant, anti-slip — safe for kitchens, bathrooms, and everywhere in between.",
      },
    },
    stats: [
      { figure: "100%", label: "Waterproof SPC planks" },
      { figure: "2", label: "Flooring series" },
      { figure: "Mon-Sat", label: "Showroom open 8:30-5:00" },
    ],
    services: {
      eyebrow: "What we do",
      title: "From showroom to finished floor — handled under one roof.",
      body: "Supply, measure, install, and support. Our Batu Kitang showroom carries physical samples so you can see, touch, and compare before deciding.",
      items: [
        {
          title: "Supply & Delivery",
          body: "SPC click-lock, rigid core, and self-adhesive vinyl planks — delivered to homes and projects across Sarawak.",
        },
        {
          title: "Professional Installation",
          body: "Click-lock and self-adhesive systems laid by experienced installers. Clean, fast, no glue needed on click-lock ranges.",
        },
        {
          title: "Showroom Consultation",
          body: "Visit our Batu Kitang showroom to compare physical samples under real light and discuss the right series for your space.",
        },
        {
          title: "On-Site Measurement",
          body: "Free on-site measurement and written quote — so you know exact coverage and cost before committing.",
        },
      ],
    },
    process: {
      eyebrow: "How we work",
      title: "A straightforward path from first message to finished floor.",
      body: "Most projects move from enquiry to installation within a few weeks. Talk to us on WhatsApp, visit the showroom, and we'll handle the rest.",
      steps: [
        {
          step: "01",
          title: "Enquire",
          body: "Message us on WhatsApp, call, or drop by the showroom to describe your space and see samples.",
        },
        {
          step: "02",
          title: "Measure",
          body: "Free on-site measurement and a written quote covering planks, accessories, and installation.",
        },
        {
          step: "03",
          title: "Install",
          body: "Delivery and professional installation by our own team — typically completed in a day or two per room.",
        },
        {
          step: "04",
          title: "Support",
          body: "Accessories, spare planks, and care advice after the job is done. We stay reachable.",
        },
      ],
    },
    collections: {
      eyebrow: "Products",
      title: "Flooring series",
      sampleCta: { label: "Request samples →", href: "#contact" },
      items: [
        {
          name: "SPC Click Lock",
          detail: "3.6mm · 4.2mm · 5mm · 100% waterproof, no glue",
          pattern:
            "linear-gradient(180deg, #c39966 0%, #a67d4d 55%, #8b6238 100%)",
          image: "/spc/spc stand.jpg",
          gallery: [
            "/spc/spc 5 001.jpg",
            "/spc/spc 5 002.jpg",
            "/spc/spc 5 003.jpg",
            "/spc/spc 5 004.jpg",
            "/spc/spc 5 005.jpg",
            "/spc/spc 5 006.jpg",
            "/spc/spc 5 007.jpg",
            "/spc/spc 5 008.jpg",
          ],
        },
        {
          name: "Rigid Core RCF Series",
          detail: "5mm · premium click-lock, deeper embossing",
          pattern:
            "linear-gradient(180deg, #5a3620 0%, #3e2414 60%, #2a1608 100%)",
          image: "/rcf/RCF 10 COLOUR.jpg",
          gallery: [
            "/rcf/RCF 001.jpg",
            "/rcf/RCF 002.jpg",
            "/rcf/RCF 003.jpg",
            "/rcf/RCF 004.jpg",
            "/rcf/RCF 005.jpg",
            "/rcf/RCF 006.jpg",
            "/rcf/RCF 007.jpg",
            "/rcf/RCF 008.jpg",
            "/rcf/RCF 009.jpg",
          ],
        },
      ],
    },
    testimonial: {
      eyebrow: "Our product promise",
      quote:
        "Waterproof. Termite proof. Anti-slip. Scratch resistant. Easy to maintain, easy to install — floors built for how Sarawak actually lives.",
      attribution: "— Woodland Flooring Company",
    },
    contact: {
      title: "Contact us on WhatsApp.",
      body: "Drop by our Batu Kitang showroom to see and feel the planks in person, or send a message any day — we'll reply with samples, pricing, and next steps.",
      phone: { display: "+60 17-859 9926", href: "tel:+60178599926" },
      email: {
        display: "woodlandflooring@hotmail.com",
        href: "mailto:woodlandflooring@hotmail.com",
      },
      address: [
        "Lot 2414 & Lot 2415",
        "Batu Kitang Light Industrial Park",
        "Jalan Batu Kitang, 93250 Kuching, Sarawak",
      ],
      hours: ["Mon–Sat · 8:30am–5:00pm", "Sunday · Closed"],
    },
    footer: {
      brand: "Woodland Flooring Company",
      logoSrc: LOGO_SRC,
      legal: "Web Development by BEVERSE",
      socials: [
        {
          label: "Shopee",
          href: "https://shopee.com.my/woodlandflooring",
          icon: "shopee",
        },
        {
          label: "Facebook",
          href: "https://www.facebook.com/woodlandflooringcompany",
          icon: "facebook",
        },
        {
          label: "Instagram",
          href: "https://www.instagram.com/woodlandflooringcompany/",
          icon: "instagram",
        },
      ],
    },
    whatsapp: {
      phone: "60178599926",
      message:
        "Hi Woodland Flooring — I'd like to ask about your SPC / vinyl flooring.",
      ariaLabel: "Chat with Woodland Flooring on WhatsApp",
    },
  };
});
