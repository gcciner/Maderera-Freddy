import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { NavidadFloatingBanner } from "@/components/NavidadFloatingBanner";
import { MediaProvider } from "@/components/MediaContext";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: `${SITE.name} | Madera Secada al Horno en Ate, Lima`,
  description: SITE.description,
  keywords: [
    "Maderera Freddy",
    "maderera en Ate",
    "madera procesada Lima",
    "madera Cachimbo",
    "madera Huayruro",
    "madera Tornillo",
    "madera para carpintería Lima",
    "pies tablares Lima",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="light" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('maderera-freddy-theme');if(t==='dark'){document.documentElement.classList.remove('light');}else{document.documentElement.classList.add('light');}}catch(e){}})();`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-obsidian text-bone antialiased selection:bg-timber selection:text-obsidian">
        <MediaProvider>
          <Navbar />
          <main className="overflow-x-clip">{children}</main>
          <Footer />
          <NavidadFloatingBanner />
          <WhatsAppFloat />
        </MediaProvider>
      </body>
    </html>
  );
}
