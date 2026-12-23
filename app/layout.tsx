import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JurisAngola",
  description: "Plataforma jurídica de Angola",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt">
      <body>{children}</body>
    </html>
  );
}
