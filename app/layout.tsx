import type { Metadata } from "next";
import { Bodoni_Moda, Manrope } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { servicos } from "@/content/servicos";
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
  openGraph: {
    title: site.nome,
    description: site.frase,
    locale: "pt_BR",
    type: "website",
    images: [{ url: site.fotoAbertura.src, width: 1920, height: 1080, alt: site.fotoAbertura.alt }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.nomeCompleto,
  alternateName: site.nome,
  url: site.url,
  email: site.contato.email,
  homeLocation: { "@type": "Place", name: "Brasília, DF" },
  sameAs: [site.contato.instagramLink],
  knowsAbout: servicos.itens,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${bodoni.variable} ${manrope.variable}`}>
      <body>
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-carvao focus:px-4 focus:py-2 focus:text-off-white"
        >
          Pular para o conteúdo
        </a>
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
