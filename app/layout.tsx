import type { Metadata } from "next";
import Script from "next/script";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Nior Media | Digital Experiences That Move Businesses Forward",
  description:
    "Nior Media designs and develops premium websites, e-commerce experiences, digital marketing systems and creative video content for ambitious businesses.",
  metadataBase: new URL("https://niormedia.online"),
  openGraph: {
    title: "Nior Media | Digital Experiences That Move Businesses Forward",
    description:
      "Web development, digital marketing and creative media designed to move businesses forward.",
    url: "https://niormedia.online",
    siteName: "Nior Media",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-G17YHXNWLM"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-G17YHXNWLM');
          `}
        </Script>
      </head>
      <body className={`${cormorant.variable} ${manrope.variable} min-h-screen flex flex-col antialiased`}>
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
