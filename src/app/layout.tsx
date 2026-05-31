import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sol Cámara · Bienes Raíces · Zona Poniente CDMX",
  description:
    "Representación privada de bienes raíces premium en Bosques de las Lomas, Lomas de Chapultepec, Interlomas, Tecamachalco y La Herradura.",
  openGraph: {
    title: "Sol Cámara · Bienes Raíces",
    description: "Propiedades premium en la Zona Poniente de Ciudad de México.",
    locale: "es_MX",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
