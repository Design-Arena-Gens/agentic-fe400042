import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Otlob 2026 - Next-Gen Food Experience",
  description: "Modern, warm, and intelligent food discovery platform",
  viewport: "width=device-width, initial-scale=1, maximum-scale=5",
  themeColor: "#FF6B35",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
