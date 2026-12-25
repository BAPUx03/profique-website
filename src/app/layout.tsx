import type { Metadata, Viewport } from "next";
import { Inter, Rubik } from "next/font/google";
import { FilmGrain } from "@/components/ui/FilmGrain";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { MenuProvider } from "@/components/layout/MenuContext";
import { PageTransition } from "@/components/layout/PageTransition";
import { Chrome } from "@/components/layout/Chrome";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LiveFavicon } from "@/components/layout/LiveFavicon";
import { Preloader } from "@/components/layout/Preloader";
import { Menu } from "@/components/layout/Menu";
import { Cursor } from "@/components/layout/Cursor";
import { site } from "@/content/site";
import "./globals.css";

const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "PROFIQUE — Make it unmistakable",
    template: "%s — PROFIQUE",
  },
  metadataBase: new URL(site.url),
  description: site.description,
  openGraph: { siteName: site.name, type: "website", url: "/" },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: "/brand/favicon.gif", type: "image/gif", sizes: "64x64" },
      { url: "/brand/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/brand/apple-touch-icon.png", sizes: "512x512", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0b",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${rubik.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-brand-black text-brand-white">
        <Chrome
          site={
            <>
              <noscript>
                <style>{"[data-preloader]{display:none}"}</style>
              </noscript>
              <a
                href="#content"
                className="fixed left-4 top-4 z-[95] -translate-y-24 rounded-pill bg-brand-lime px-6 py-3 font-bold text-brand-black focus:translate-y-0"
              >
                Skip to content
              </a>
              <Preloader />
              <SmoothScroll>
                <PageTransition>
                  <MenuProvider>
                    <Header />
                    <Menu />
                    <div id="content" tabIndex={-1} className="flex-1 overflow-x-clip outline-none">
                      {children}
                    </div>
                    <Footer />
                  </MenuProvider>
                </PageTransition>
              </SmoothScroll>
              <FilmGrain />
              <LiveFavicon />
              <Cursor />
            </>
          }
        >
          {children}
        </Chrome>
      </body>
    </html>
  );
}
