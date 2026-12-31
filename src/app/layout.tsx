import type { Metadata } from "next";
import { Cinzel_Decorative, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel_Decorative({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-cinzel",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "800"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "2026 Friends Wrapped — A Year Written in Stars",
  description: "Kilas balik perjalanan circle kita sepanjang tahun 2026.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${cinzel.variable} ${jakarta.variable}`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}