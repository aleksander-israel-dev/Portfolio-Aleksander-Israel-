import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";

import "@fontsource/rubik-mono-one";
import "@fontsource/permanent-marker";
import "@fontsource/space-mono/400.css";
import "@fontsource/space-mono/700.css";
import "@fontsource/caveat/600.css";
import "./globals.css";

import { portfolio } from "@/data/portfolio";
import { ThemeProvider } from "@/components/theme-provider";
import { MobileBar, Sidebar } from "@/components/sidebar";

export const metadata: Metadata = {
  title: `${portfolio.name} · ${portfolio.role}`,
  description: portfolio.heroLine,
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfaf6" },
    { media: "(prefers-color-scheme: dark)", color: "#141414" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${GeistSans.variable} font-sans antialiased`}>
        {/* Light is the default. Visitors can switch to Dark or Auto (follows their device). */}
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <div className="md:grid md:grid-cols-[230px_minmax(0,1fr)] lg:grid-cols-[250px_minmax(0,1fr)]">
            <Sidebar />
            <MobileBar />
            <div className="min-w-0">
              <main className="mx-auto max-w-4xl px-4 sm:px-8">{children}</main>
              <footer className="mx-auto max-w-4xl px-4 pb-10 sm:px-8">
                <div className="flex flex-col gap-2 border-t-2 pt-6 sm:flex-row sm:items-end sm:justify-between">
                  {portfolio.motto && <p className="hand text-lg">“{portfolio.motto}”</p>}
                  <p className="label-mono text-muted-foreground text-[11px]">
                    © {new Date().getFullYear()} {portfolio.name}
                  </p>
                </div>
              </footer>
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
