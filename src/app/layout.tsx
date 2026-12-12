import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://hindustansawmill.in"),
  title: {
    default: "Best Timber Suppliers in Mysuru | Saw Mill & Wood Industries, Karnataka",
    template: "%s",
  },
  description:
    "Trusted timber suppliers in Karnataka, since 1971. Explore quality timber, wooden planks & shuttering plywood for your project.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Hindustan Saw Mill & Wood Industries",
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
      suppressHydrationWarning
      className={`${cormorant.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#DCE0D9] text-[#222222]">
        <Script id="curtain-intro-init" strategy="beforeInteractive">{`(function(){try{var home=/^\\/(?:timber-suppliers-mysuru\\/?){0,1}$/.test(location.pathname);if(home&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.setAttribute('data-curtain-pending','');setTimeout(function(){document.documentElement.removeAttribute('data-curtain-pending')},8000)}}catch(e){}})();`}</Script>
        {children}
      </body>
    </html>
  );
}
