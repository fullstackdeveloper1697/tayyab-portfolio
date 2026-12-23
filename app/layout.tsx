import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider, themeScript } from "@/components/Theme";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "Muhammad Tayyab — Full Stack Developer",
  description:
    "Full Stack Developer building scalable, production-ready web apps with React, Next.js, Node.js and TypeScript.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Muhammad Tayyab — Full Stack Developer",
    description: "React • Next.js • Node.js • TypeScript • AI/ML",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0F0F0F" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ThemeProvider>
          <SmoothScroll />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
