import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/geist";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Animate from "@/components/Animate";
import ImageWarmup from "@/components/ImageWarmup";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.buzztiger.in"),
  title: { default: "Buzz Tiger | Amplify the roar of your brand", template: "%s | Buzz Tiger" },
  description:
    "Buzz Tiger is a Mumbai brand studio for branding, marketing, technical solutions, consultancy and export trading. 50+ brands across India, Dubai, Australia and Canada since 2018.",
  icons: { icon: `${base}/img/cropped-Logo-dark.png`, apple: `${base}/img/cropped-Logo-dark.png` },
  openGraph: { type: "website", siteName: "Buzz Tiger", images: [`${base}/img/people/people-01.webp`] },
};

export const viewport: Viewport = { themeColor: "#000000", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Preloader />
        <SmoothScroll />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Cursor />
        <Animate />
        <ImageWarmup />
      </body>
    </html>
  );
}
