import type { Metadata } from "next";
import "./globals.css";
import CookieBanner from "@/components/CookieBanner";

export const metadata: Metadata = {
  title: "AFK DIGITAL | Tecnologia que Move o Seu Negócio",
  description: "Soluções completas e inovadoras para impulsionar, proteger e transformar o seu negócio. Desenvolvimento de Software, Consultoria TI, Cibersegurança e mais.",
  icons: {
    icon: '/icone.png',
  },
  openGraph: {
    title: "AFK DIGITAL | Website Corporativo Futurista",
    description: "Transformação Digital e Inovação Tecnológica.",
    type: "website",
    locale: "pt_PT",
    url: "https://afk.sitafel.com",
    siteName: "AFK DIGITAL",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Montserrat:wght@400;600;700&family=Inter:wght@100..900&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased bg-[#f2f2f0] text-[#111111]">
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
