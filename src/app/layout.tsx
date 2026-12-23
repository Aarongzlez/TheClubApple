import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Club Apple | Idaho Falls health club, open 24 hours Tuesday to Friday",
    template: "%s | Club Apple, Idaho Falls",
  },
  description:
    "Weights, indoor pools, tennis courts, child care and 500+ classes a month in Idaho Falls. Open 24 hours Tuesday to Friday.",
  // Private client demo. Remove at launch.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { viewportFit: "cover", themeColor: "#0A0807" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={archivo.variable}>
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <SiteNav />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
