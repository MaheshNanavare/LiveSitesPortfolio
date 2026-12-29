import type { Metadata } from "next";
import { Archivo, Martian_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import { portrait } from "@/data/portrait";
import { siteUrl } from "@/data/site";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const martian = Martian_Mono({
  variable: "--font-martian",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Mahesh Nanavare | Software Developer, Bristol",
  description:
    "Mahesh Nanavare, a full-stack software developer in Bristol, UK. Volunteer junior developer at Occasia. MSc Computer Science, University of Bristol.",
  // Pages inherit this, so it holds only what is true of every page. Each
  // page sets its own canonical link; one here would point them all home.
  openGraph: {
    type: "website",
    siteName: "Mahesh Nanavare",
    locale: "en_GB",
    images: [{ url: portrait.src, width: 960, height: 1259, alt: portrait.alt }],
  },
  twitter: { card: "summary" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} ${martian.variable}`}>
      <body className="min-h-dvh flex flex-col font-sans text-[17px] leading-relaxed antialiased">
        <SiteNav />
        <main className="flex-1 w-full">{children}</main>
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
