import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Modern Business Agent",
  description: "Corporate branding logo concept for a professional agent service."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
