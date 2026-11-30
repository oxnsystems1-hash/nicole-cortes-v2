import type { Metadata } from "next";
import { Bodoni_Moda, Manrope } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { LenisProvider } from "@/components/lenis-provider";
import { WhatsappFixo } from "@/components/whatsapp-fixo";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
});
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.nome,
  description: site.frase,
  openGraph: { title: site.nome, description: site.frase, locale: "pt_BR", type: "website" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.nomeCompleto,
  alternateName: site.nome,
  url: site.url,
  email: site.contato.email,
  address: { "@type": "PostalAddress", addressLocality: "Brasília", addressRegion: "DF", addressCountry: "BR" },
  sameAs: [site.contato.instagramLink],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${bodoni.variable} ${manrope.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LenisProvider>{children}</LenisProvider>
        <WhatsappFixo />
      </body>
    </html>
  );
}
