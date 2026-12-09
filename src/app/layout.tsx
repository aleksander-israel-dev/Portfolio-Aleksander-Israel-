import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";

import "./globals.css";
import { portfolio } from "@/data/portfolio";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: `${portfolio.name} · ${portfolio.role}`,
  description: portfolio.intro,
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#0f141c" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${GeistSans.variable} ${GeistMono.variable} font-sans antialiased`}>
        {/* defaultTheme="system" follows the visitor's phone/computer setting until they click the switch */}
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <SiteHeader />
          <main className="mx-auto max-w-5xl px-4 sm:px-6">{children}</main>
          <footer className="text-muted-foreground mx-auto max-w-5xl border-t px-4 py-8 text-sm sm:px-6">
            © {new Date().getFullYear()} {portfolio.name}
            {portfolio.motto && <span className="block italic sm:inline sm:before:content-['_·_']">“{portfolio.motto}”</span>}
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
