# Scrape — https://www.ellisbespoke.com/en (home), 2026-12-02

Screenshots (1440×900): `01-hero.jpg`, `02-steps-about.jpg`, `03-values-experience.jpg`, `04-instore-elliswoman.jpg`.
Images downloaded to `public/images/{home,products,partners}/` (original filenames).

## Tokens observed

- Fonts: **DM Serif Text** 400 (headings, often UPPERCASE), **Montserrat** 300/400/500/700 (body, nav, labels).
- Text: `#141414` (main), `#696969` (muted), white on photos.
- Accent: petrol `#2D4956`, lime footer bar `#D5E387`; values band = white → warm beige gradient.
- Layout: white page, fixed white nav (logo centered), full-bleed photos, square-ish 8px cards.
- Floating contact stack bottom-right (phone, LINE, WhatsApp, map) — 56px white circles.
- Page scrolls inside an inner `div.h-full overflow-x-hidden` (not the window) — we will NOT copy that.

## SEO problems found

- **13 × `<h1>`** — every heading, and even two body paragraphs, are `<h1>`. No h2/h3.
- Hero image alt = "Description of the image"; Instagram tiles alt "Product 1…4"; partner logos "Partner logo N".
- Section title "A made-for-you experience" is used twice.

## Content, in page order

1. **Nav** — HOME /en · SHOP /en/shop · BLAZER /en/shop?category=blazer · VEST /en/shop?category=vest · FIND MY STYLE /quiz | logo | ABOUT US /en/about · CONTACT /en/contact · Log in /en/account · Cart /en/cart · EN.
2. **Hero** (banner1.webp, grey blazer on chair) — monogram, "ELLIS TO YOU" / "A MADE-FOR-YOU EXPERIENCE" / "DELIVERED IN STYLE", button "Start now →".
3. **Recommended for You** + "SEE MORE" → /en/shop. 6 products (images in `products/`):
   Classic Blazer – Peak Lapel, Two Buttons · Vest – Four Buttons · Classic Blazer – Six Buttons · Oversized Blazer – Two Buttons · Cropped Blazer – Peak Lapel · Collarless Blazer – Chest Pocket. (Links /en/shop/<id>.)
4. **How it works** — 4 steps with line icons:
   1 Choose your style — Choose the silhouette that suits your style and occasion, from classic and oversized blazers to cropped styles and vests.
   2 Customize your fit — Start with the standard size closest to your measurements. Selected styles also allow you to fine-tune the shoulder width, sleeve length, and garment length.
   3 Make it yours — Choose your fabric, lining, and buttons to create a piece that is uniquely yours.
   4 Made & delivered — Your piece is made according to your selections, carefully inspected for quality, and delivered directly to your door.
5. **About** — big "ELLIS" wordmark, "A made-for-you experience — Crafted with Intention, Designed to Empower", 2 paragraphs (see `src/content/home.ts`), READ MORE → /en/about. Collage image `short-about-section.webp`; `empowering-abstract-text.png` (wide script text).
6. **Values** (beige gradient band, 3 icons): Suits designed for women · Craftsmanship · Exclusive fabric.
7. **The experience** — heading + 4 tall photos with captions: Made-to-order suits, delivered to your door · Premium tailoring with precision cutting to Ellis standards · Customizable design, fabric, and sizing options · Complimentary style guidance from our personal stylist.
8. **In-store experience** (the-experience-in-store.jpg) — EL monogram, address "2156 Sukhumvit Road, Phra Khanong Tai, Phra Khanong, Bangkok 10260", buttons Shop now / Contact us.
9. **#ELLISWOMAN** — "Your Size Is Just the Starting Point" + paragraph; 4 Instagram tiles (social-link1-4.webp) linking to IG posts.
10. **Our partners** — 11 fabric-mill logos (partners/1-11.png, 400×300 on white).
11. **Footer** — lime bar "© 2026 ELLIS Bespoke Co., Ltd. All rights reserved."

Contacts: tel 087-694-4999 · LINE @ellisth https://lin.ee/6GrvXDi · WhatsApp https://wa.me/qr/DYCYY2QL3WNBE1 · Maps https://maps.app.goo.gl/9pzZgsZY2hiusZhu7
