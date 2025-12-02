import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { siteConfig } from "@/content/site";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { FloatingBackground } from "@/components/layout/floating-background";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export async function generateMetadata(): Promise<Metadata> {
  const { name, tagline, bio } = siteConfig.profile;

  return {
    title: `${name} · Portfolio`,
    description: bio,
    metadataBase: new URL("https://villaluzmarketing.com"),
    openGraph: {
      title: `${name} · ${tagline}`,
      description: bio,
      type: "website",
      url: "https://villaluzmarketing.com",
    },
    twitter: {
      card: "summary_large_image",
      title: `${name} · ${tagline}`,
      description: bio,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-[#050507] text-white antialiased`}
      >
        <SmoothScroll>
          <FloatingBackground />
          <div className="relative flex min-h-screen flex-col">
            <Navbar />
            <main className="relative flex-1">{children}</main>
            <Footer />
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
