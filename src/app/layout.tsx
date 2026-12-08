import type { Metadata } from "next";
import { Anton, Outfit } from "next/font/google";
import "./globals.css";

const display = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const body = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Wilhelm Reyes | Java Fullstack Developer & Software Architect",
  description: "Portafolio de Wilhelm Reyes: desarrollo fullstack con Java y Spring Boot, arquitectura de software, automatización y despliegue de soluciones en VPS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
