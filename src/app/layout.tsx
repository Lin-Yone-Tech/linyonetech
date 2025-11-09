import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Earthquake Response Platform - Community Safety Network",
  description: "A comprehensive platform supporting communities before, during, and after earthquakes through real-time alerts, coordination tools, and recovery assistance. Available in Burmese and English.",
  keywords: ["earthquake", "disaster response", "community safety", "emergency alerts", "volunteer network", "family locator", "Myanmar", "Burmese"],
  authors: [{ name: "Earthquake Response Team" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Earthquake Response Platform",
    description: "Communities Supporting Communities Before, During, and After Earthquakes",
    url: "https://earthquake-response.platform",
    siteName: "Earthquake Response Platform",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Earthquake Response Platform",
    description: "Real-time earthquake alerts, coordination tools, and community support",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
