import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bcodex-dev.vercel.app"),

  title: {
    default: "BCodeX | Animaciones Web 2D y 3D",
    template: "%s | BCodeX",
  },

  description:
    "Explora animaciones web interactivas, proyectos y tutoriales sobre Canvas API, JavaScript y Three.js. Aprende cómo crear gráficos, efectos y experiencias 2D y 3D para la web.",

  keywords: [
    "animaciones web",
    "Canvas API",
    "Three.js",
    "JavaScript",
    "animaciones JavaScript",
    "gráficos 2D",
    "gráficos 3D",
    "WebGL",
    "desarrollo web",
    "tutoriales JavaScript",
    "tutoriales Canvas",
    "tutoriales Three.js",
  ],

  authors: [
    {
      name: "BCodeX",
    },
  ],

  creator: "BCodeX",
  publisher: "BCodeX",

  verification: {
    google: "YmrQAKOvi-3ozcZlRuQIfwx2UoXNIF7-XMdhO48NWS8",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://bcodex-dev.vercel.app",
    siteName: "BCodeX",
    title: "BCodeX | Animaciones Web 2D y 3D",
    description:
      "Animaciones web interactivas, proyectos y tutoriales sobre Canvas API, JavaScript y Three.js.",
  },

  twitter: {
    card: "summary_large_image",
    title: "BCodeX | Animaciones Web 2D y 3D",
    description:
      "Explora proyectos y tutoriales de Canvas API, JavaScript y Three.js.",
  },

  alternates: {
    canonical: "https://bcodex-dev.vercel.app",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.className} ${geistMono.variable} bg-black text-white`}
      >
        <Navbar />

        <main className="min-h-screen">{children}</main>

        <Footer />
      </body>
    </html>
  );
}