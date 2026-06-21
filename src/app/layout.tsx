import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Joyous Fashion Store | Elevate Your Style",
  description:
    "Premium women's fashion in Asaba, Nigeria. Shop dresses, tops, skirts, shoes, bags, and accessories. Fashion for every woman, every day.",
  keywords: [
    "Joyous Fashion Store",
    "women fashion Asaba",
    "dresses Nigeria",
    "fashion store Delta State",
    "premium women clothing",
    "Joyous fashion",
  ],
  authors: [{ name: "Joyous Fashion Store" }],
  creator: "Joyous Fashion Store",
  openGraph: {
    title: "Joyous Fashion Store | Elevate Your Style",
    description: "Fashion for every woman, every day. Premium styles in Asaba.",
    type: "website",
    locale: "en_NG",
    siteName: "Joyous Fashion Store",
  },
  twitter: {
    card: "summary_large_image",
    title: "Joyous Fashion Store",
    description: "Fashion for every woman, every day.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0D0D0D",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,500;1,700&family=Montserrat:wght@200;300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-onyx text-cream antialiased">{children}</body>
    </html>
  );
}
