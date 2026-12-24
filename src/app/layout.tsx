import type { Metadata } from "next";
import { Anton, Bebas_Neue, Inter, Manrope, Oswald } from "next/font/google";
import "./globals.css";
import { BUSINESS } from "@/data/business";
import { buildHealthClubJsonLd, DEFAULT_KEYWORDS, SITE_URL } from "@/lib/seo";
import { MotionShell } from "@/components/MotionShell";
import { CinematicIntro } from "@/components/CinematicIntro";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { PageTransition } from "@/components/PageTransition";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${BUSINESS.fullName} | ${BUSINESS.tagline}`,
  description: `Established in ${BUSINESS.establishedYear} by ${BUSINESS.founder} in Mettupalayam, Coimbatore. Unisex strength training, bodybuilding, fat loss, cardio, personal training, and dedicated female batches.`,
  keywords: DEFAULT_KEYWORDS,
  icons: {
    icon: "/images/arokiya/branding/arokiya-crest.png",
  },
  openGraph: {
    title: `${BUSINESS.fullName} | Est. ${BUSINESS.establishedYear}`,
    description: BUSINESS.tagline,
    url: SITE_URL,
    siteName: BUSINESS.fullName,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/arokiya/hero/arokiya-team-stage.webp",
        width: 1280,
        height: 853,
        alt: `${BUSINESS.name} — Founded by ${BUSINESS.founder}`,
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = buildHealthClubJsonLd();

  return (
    <html
      lang="en"
      className={`${anton.variable} ${bebas.variable} ${oswald.variable} ${inter.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#101010] text-[#F4F4F4]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[110] focus:bg-[#D7FF32] focus:px-4 focus:py-2.5 focus:text-xs focus:font-bold focus:uppercase focus:tracking-[0.18em] focus:text-[#101010]"
        >
          Skip to main content
        </a>
        <CinematicIntro />
        <MotionShell>
          <Navbar />
          <main id="main-content" className="flex-1">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <FloatingActions />
        </MotionShell>
      </body>
    </html>
  );
}
