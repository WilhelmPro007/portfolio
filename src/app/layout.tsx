import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="es">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
