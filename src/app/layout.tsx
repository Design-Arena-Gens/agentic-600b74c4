import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://agentic-600b74c4.vercel.app"),
  title: "Dasdasadasasdas | Chaos Composition Studio",
  description:
    "Transform random strings into harmonious gradients, sonic textures, and ambient patterns with the Dasdasadasasdas creative playground.",
  openGraph: {
    title: "Dasdasadasasdas | Chaos Composition Studio",
    description:
      "A playful studio that turns chaotic phrases into color palettes, waveforms, and future-facing concepts.",
    url: "https://agentic-600b74c4.vercel.app",
    siteName: "Dasdasadasasdas",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dasdasadasasdas",
    description:
      "Compose artful gradients and experimental systems from pure randomness.",
    creator: "@dasdasadas",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
