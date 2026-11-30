import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Private Banking Platform · Design Preview",
  description: "A public design preview for a wealth-management information platform. No authentication or live financial data is connected.",
  robots: { index: false, follow: false }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
