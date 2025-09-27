import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { SessionProvider } from "@/components/providers/session-provider";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SIMPEN - SIstem Manajemen PENjualan",
  description: "Platform modern untuk mengelola dokumen penjualan: Penawaran Harga, Surat Pesanan, dan Purchase Order",
  keywords: ["SIMPEN", "sistem manajemen penjualan", "penawaran harga", "surat pesanan", "purchase order", "manajemen dokumen"],
  authors: [{ name: "Internal Team" }],
  openGraph: {
    title: "SIMPEN - SIstem Manajemen PENjualan",
    description: "Platform modern untuk mengelola dokumen penjualan",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <SessionProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange={false}
            storageKey="simpen-theme"
          >
            {children}
            <Toaster />
          </ThemeProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
