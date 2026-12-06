import type { Metadata } from "next";
import { LocaleShell } from "@/components/locale-shell";
import "./globals.css";

export const metadata: Metadata = {
  title: "dglxss — a few builds, ready to work",
  description: "Digital artist and web designer. A few sites I've built, and I'm ready to work.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-black text-white antialiased">
        <LocaleShell>{children}</LocaleShell>
      </body>
    </html>
  );
}
