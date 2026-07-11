import type { Metadata } from "next";
import { Cormorant_Garamond, Mulish } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600"],
  display: "swap",
});

const siteUrl = "https://www.leqtroniq.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "LEQTRONIQ — Cameras for Creators",
    template: "%s — LEQTRONIQ",
  },
  description:
    "LEQTRONIQ builds cinematic 4K and 8K cameras for creators — true optical zoom, night vision, and vlogging-first design. Designed and shipped in India.",
  keywords: [
    "LEQTRONIQ",
    "4K camera",
    "vlogging camera",
    "optical zoom camera",
    "camera India",
    "digicam",
  ],
  openGraph: {
    title: "LEQTRONIQ — Cameras for Creators",
    description:
      "Cinematic 4K and 8K cameras built for creators. True optical zoom, night vision, and vlogging-first design.",
    url: siteUrl,
    siteName: "LEQTRONIQ",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LEQTRONIQ — Cameras for Creators",
    description:
      "Cinematic 4K and 8K cameras built for creators. True optical zoom, night vision, and vlogging-first design.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${mulish.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-bg text-text">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
