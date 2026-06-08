import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ITIM — Thesis Defense Management System",
  description:
    "Application web de gestion des notes, compositions de jurys et délibérations de soutenances de thèses pour l'ITIM — Institut des Technologies de l'Information et de Management.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="bg-ivory-DEFAULT text-navy-DEFAULT font-sans overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
