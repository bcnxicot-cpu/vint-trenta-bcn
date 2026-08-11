import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://vint-trenta-bcn.vercel.app"),
  title: "Vint-Trenta — Restauración de muebles y objetos en Barcelona",
  description:
    "Taller de restauración en Barcelona. Muebles, metales, lámparas, porcelana, cristal, pintura, dorados y policromías.",
  openGraph: {
    title: "Vint-Trenta — Hay cosas que no se reemplazan",
    description: "Restauración de muebles y objetos en Barcelona.",
    type: "website",
    locale: "es_ES",
    images: ["/images/hero-chair.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#e7dfcf",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
