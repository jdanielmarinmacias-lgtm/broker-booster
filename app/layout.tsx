import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Broker Booster - Plataforma",
  description: "Academia - Plataforma",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-slate-50">{children}</body>
    </html>
  );
}
