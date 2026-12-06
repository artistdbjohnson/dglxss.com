import type { Metadata } from "next";
import { LocaleShell } from "@/components/locale-shell";
import "./globals.css";

export const metadata: Metadata = {
  title: "dglxss",
  description: "what dreams may come true",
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
