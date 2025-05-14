// app/layout.jsx (or app/layout.tsx if using TS)
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Inconsolata } from 'next/font/google';
import { ThemeProvider } from "@/components/theme-provider";
import LoaderWrapper from "@/components/LoaderWrapper";

const inconsolata = Inconsolata({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-inconsolata',
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Virendra Portfolio",
  description: "Hand-built portfolio project from scratch.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inconsolata.variable} suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased font-inconsolata`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LoaderWrapper>
            {children}
          </LoaderWrapper>
        </ThemeProvider>
      </body>
    </html>
  );
}
