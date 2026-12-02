/**
 * Content contract for the home page — ALL copy lives here (lead-owned, read-only for builders).
 *
 * SEO heading outline (the only one allowed on the page):
 *   h1  hero.h1                          — exactly one per page
 *   h2  each section's `heading`
 *   h3  product names, step titles, value titles, experience captions
 * Eyebrows / taglines / kickers are <p>, never headings. Wordmarks are decorative (aria-hidden).
 */

const SHOP = "https://www.ellisbespoke.com/en/shop";
const IMG = "/images";

export type Link = { label: string; href: string };
export type Img = { src: string; alt: string; width: number; height: number };

export const site = {
  name: "ELLIS",
  legalName: "ELLIS Bespoke Co., Ltd.",
  url: "https://www.ellisbespoke.com",
  title: "Made-to-Order Women's Suits & Blazers in Bangkok | ELLIS",
  description:
    "Made-to-order women's suits, blazers and vests, cut on patterns designed for women. Choose your style, fit, fabric and buttons online or at our Sukhumvit studio in Bangkok.",
  address: {
    street: "2156 Sukhumvit Road, Phra Khanong Tai",
    district: "Phra Khanong",
    city: "Bangkok",
    postalCode: "10260",
    country: "TH",
    full: "2156 Sukhumvit Road, Phra Khanong Tai, Phra Khanong, Bangkok 10260",
  },
  phone: { display: "087-694-4999", href: "tel:+66876944999" },
  contacts: [
    { kind: "phone", label: "Call 087-694-4999", href: "tel:+66876944999" },
    { kind: "line", label: "LINE @ellisth", href: "https://lin.ee/6GrvXDi" },
    { kind: "whatsapp", label: "WhatsApp", href: "https://wa.me/qr/DYCYY2QL3WNBE1" },
    { kind: "map", label: "Open in Google Maps", href: "https://maps.app.goo.gl/9pzZgsZY2hiusZhu7" },
  ] as const,
  copyright: "© 2026 ELLIS Bespoke Co., Ltd. All rights reserved.",
};

export const nav = {
  left: [
    { label: "Home", href: "#top" },
    { label: "Shop", href: SHOP },
    { label: "Blazers", href: `${SHOP}?category=blazer` },
    { label: "Vests", href: `${SHOP}?category=vest` },
    { label: "Find my style", href: "https://www.ellisbespoke.com/quiz" },
  ] satisfies Link[],
  right: [
    { label: "About us", href: "#about" },
    { label: "Contact", href: "#store" },
  ] satisfies Link[],
};

export const hero = {
  id: "top",
  kicker: "Ellis to you", // <p>, small caps above the h1
  h1: "Women's suits, made for you", // the page's only <h1>
  sub: "A made-for-you experience, delivered in style.", // <p>
  cta: { label: "Start now", href: SHOP } satisfies Link,
  image: {
    src: `${IMG}/home/banner1.webp`,
    alt: "Woman in a tailored grey ELLIS peak-lapel blazer seated on a chrome chair",
    width: 3200,
    height: 1623,
  } satisfies Img,
};

export type Product = { name: string; type: "Blazer" | "Vest"; href: string; image: Img };
const product = (id: string, file: string, name: string, type: Product["type"], alt: string): Product => ({
  name,
  type,
  href: `${SHOP}/${id}`,
  image: { src: `${IMG}/products/${file}.jpg`, alt, width: 1292, height: 1709 },
});

export const recommended = {
  id: "collection",
  eyebrow: "Recommended for you",
  heading: "Tailored blazers & vests", // h2
  more: { label: "See the full collection", href: SHOP } satisfies Link,
  products: [
    product("68cba21c7df12854b4c97e80", "classic-peak-2btn", "Classic Blazer – Peak Lapel, Two Buttons", "Blazer", "Classic two-button women's blazer with peak lapels"),
    product("68cba3bc7df12854b4c98341", "vest-4btn", "Vest – Four Buttons", "Vest", "Tailored four-button women's vest"),
    product("68cba3327df12854b4c981a7", "classic-6btn", "Classic Blazer – Six Buttons", "Blazer", "Double-breasted six-button women's blazer"),
    product("68cba2c47df12854b4c9806c", "oversized-2btn", "Oversized Blazer – Two Buttons", "Blazer", "Relaxed oversized two-button women's blazer"),
    product("68cba2007df12854b4c97e2e", "cropped-peak", "Cropped Blazer – Peak Lapel", "Blazer", "Cropped women's blazer with peak lapels"),
    product("68cba2717df12854b4c97f76", "collarless-pocket", "Collarless Blazer – Chest Pocket", "Blazer", "Collarless women's blazer with chest pocket"),
  ],
};

export const howItWorks = {
  id: "how-it-works",
  eyebrow: "How it works",
  heading: "From your measurements to your door in four steps", // h2
  steps: [
    { title: "Choose your style", body: "Pick the silhouette for your style and occasion — classic or oversized blazers, cropped cuts and vests.", icon: `${IMG}/home/how-it-works-step1.png` },
    { title: "Customize your fit", body: "Start from the standard size closest to your measurements. Selected styles let you fine-tune shoulder width, sleeve length and garment length.", icon: `${IMG}/home/how-it-works-step3.png` },
    { title: "Make it yours", body: "Choose the fabric, lining and buttons that make the piece uniquely yours.", icon: `${IMG}/home/how-it-works-step2.png` },
    { title: "Made & delivered", body: "Your piece is made to your selections, inspected for quality and delivered to your door.", icon: `${IMG}/home/how-it-works-step4.png` },
  ],
};

export const about = {
  id: "about",
  wordmark: "ELLIS", // decorative, aria-hidden
  heading: "Crafted with intention, designed to empower", // h2
  tagline: "A made-for-you experience", // <p> eyebrow
  body: [
    "At Ellis, we believe a suit should do more than fit — it should reflect who you are. Every pattern is designed exclusively for women, not altered from menswear, and every stitch carries intention. To us, a suit isn't just clothing. It's confidence, elegance, and the power to walk your own path.",
    "The best part? You're part of the process. From fabric and fit to every tailored detail, each Ellis suit is co-created with you. Whether made-to-order or ready-to-wear, it's crafted with masterful precision — so when you put it on, it's not just a suit that fits. It's yours, in every sense of the word.",
  ],
  more: { label: "Read our story", href: "https://www.ellisbespoke.com/en/about" } satisfies Link,
  image: { src: `${IMG}/home/short-about-section.webp`, alt: "ELLIS lookbook collage: pinstripe, burgundy and ivory blazers designed for women", width: 1020, height: 1201 } satisfies Img,
  script: { src: `${IMG}/home/empowering-abstract-text.png`, alt: "", width: 2608, height: 278 } satisfies Img, // decorative
};

export const values = {
  id: "values",
  heading: "Why women choose ELLIS", // h2 (visually small / can be sr-only+eyebrow — see PLAN)
  items: [
    { title: "Suits designed for women", body: "Every woman has her own style, so every pattern starts from a woman's body — never adapted from menswear.", icon: `${IMG}/home/the-experience-icon1.png` },
    { title: "Master craftsmanship", body: "Cut and finished by master tailors with decades of experience, so your garment speaks before you say a word.", icon: `${IMG}/home/the-experience-icon2.png` },
    { title: "Exclusive fabrics", body: "Partnerships with leading fabric mills bring you a distinctive selection of suiting cloth.", icon: `${IMG}/home/the-experience-icon3.png` },
  ],
};

export const experience = {
  id: "experience",
  eyebrow: "The ELLIS experience",
  heading: "Made-to-order tailoring, from fitting to delivery", // h2
  items: [
    { title: "Made-to-order suits, delivered to your door", image: { src: `${IMG}/home/the-experience-section1.webp`, alt: "Ivory ELLIS blazer on a hanger", width: 1200, height: 1783 } },
    { title: "Premium tailoring, cut precisely to ELLIS standards", image: { src: `${IMG}/home/the-experience-section2.webp`, alt: "Model in a cropped ivory jacket with gold buttons", width: 1200, height: 1783 } },
    { title: "Customizable design, fabric and sizing", image: { src: `${IMG}/home/the-experience-section3.webp`, alt: "Close-up of decorative buttons on an ivory jacket", width: 1200, height: 1783 } },
    { title: "Complimentary guidance from a personal stylist", image: { src: `${IMG}/home/the-experience-section4.webp`, alt: "Ivory blazer sleeve with four-button cuff", width: 1200, height: 1783 } },
  ] satisfies { title: string; image: Img }[],
};

export const store = {
  id: "store",
  eyebrow: "In-store experience",
  heading: "Visit our tailoring studio on Sukhumvit, Bangkok", // h2
  // address renders in <address>
  actions: [
    { label: "Shop online", href: SHOP },
    { label: "Get directions", href: "https://maps.app.goo.gl/9pzZgsZY2hiusZhu7" },
  ] satisfies Link[],
  image: { src: `${IMG}/home/the-experience-in-store.jpg`, alt: "Inside the ELLIS store: travertine walls, marble table and rails of tailored jackets", width: 4250, height: 2141 } satisfies Img,
};

export const community = {
  id: "elliswoman",
  eyebrow: "#ELLISWOMAN",
  heading: "Your size is just the starting point", // h2
  chip: "Instagram", // always-visible label on each tile (with InstagramIcon)
  body: "ELLIS TO YOU brings ELLIS's expertise in women's tailoring online. Choose your style, size, fabric and details — selected designs also let you fine-tune key proportions before your piece is made to order.",
  posts: [
    { href: "https://www.instagram.com/p/DSuil7GAeO9/", image: { src: `${IMG}/home/social-link1.webp`, alt: "#ELLISWOMAN on Instagram — look 1", width: 1047, height: 1587 } },
    { href: "https://www.instagram.com/reels/DSXZNDhgWLA/", image: { src: `${IMG}/home/social-link2.webp`, alt: "#ELLISWOMAN on Instagram — look 2", width: 1047, height: 1587 } },
    { href: "https://www.instagram.com/reels/DU0DMVIAV97/", image: { src: `${IMG}/home/social-link3.webp`, alt: "#ELLISWOMAN on Instagram — look 3", width: 1047, height: 1587 } },
    { href: "https://www.instagram.com/reels/DZ9wc3Lh1i_/", image: { src: `${IMG}/home/social-link4.webp`, alt: "#ELLISWOMAN on Instagram — look 4", width: 1047, height: 1587 } },
  ] satisfies { href: string; image: Img }[],
};

export const partners = {
  id: "partners",
  heading: "Our fabric partners", // h2
  logos: Array.from({ length: 11 }, (_, i) => ({
    src: `${IMG}/partners/${i + 1}.png`,
    alt: `Fabric mill partner ${i + 1}`, // TODO(lead): replace with mill names when known
    width: 400,
    height: 300,
  })) satisfies Img[],
};
