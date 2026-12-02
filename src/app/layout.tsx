import type { Metadata, Viewport } from "next";
import { DM_Serif_Text, Montserrat } from "next/font/google";
import { SmoothScroll } from "@/components/shared/smooth-scroll";
import { site } from "@/content/home";
import "./globals.css";

const display = DM_Serif_Text({ variable: "--font-dm-serif", subsets: ["latin"], weight: "400", display: "swap" });
const sans = Montserrat({ variable: "--font-montserrat", subsets: ["latin"], weight: ["300", "400", "500", "600"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? site.url),
  title: site.title,
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/en" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [{ url: "/images/home/banner1.webp", width: 3200, height: 1623, alt: "ELLIS made-to-order women's blazer" }],
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="min-h-svh">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
