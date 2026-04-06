import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JuniorNet",
  description: "La plataforma donde los juniors construyen sus propias startups.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
