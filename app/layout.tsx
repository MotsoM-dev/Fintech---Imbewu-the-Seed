import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "Imbewu - Digitise Today. Build Your Footprint.",
  description: "A digital credibility platform helping informal, micro, and small businesses become visible, trusted, and finance-ready.",
  icons: {
    icon: "/imbewu-icon.png",
    shortcut: "/imbewu-icon.png",
    apple: "/imbewu-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-dvh">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
