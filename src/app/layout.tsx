import type { Metadata, Viewport } from "next";
import { Inter, Rubik } from "next/font/google";
import { FilmGrain } from "@/components/ui/FilmGrain";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { MenuProvider } from "@/components/layout/MenuContext";
import { PageTransition } from "@/components/layout/PageTransition";
import { Header } from "@/components/layout/Header";
import { Menu } from "@/components/layout/Menu";
import { Cursor } from "@/components/ui/Cursor";
import "./globals.css";

const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["latin"],
  weight: ["400", "700"],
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
    default: "PROFIQUE",
    template: "%s | PROFIQUE",
  },
  description: "PROFIQUE is a premium creative and brand studio.",
  icons: {
    icon: [
      { url: "/brand/favicon.svg", type: "image/svg+xml" },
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
        <SmoothScroll>
          <PageTransition>
            <MenuProvider>
              <Header />
              <Menu />
              {children}
              <Cursor />
            </MenuProvider>
          </PageTransition>
        </SmoothScroll>
        <FilmGrain />
      </body>
    </html>
  );
}
