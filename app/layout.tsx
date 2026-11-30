import type { Metadata } from "next";
import { Montserrat, Pinyon_Script, Playfair_Display } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { servicos } from "@/content/servicos";
import { LenisProvider } from "@/components/lenis-provider";
import { WhatsappFixo } from "@/components/whatsapp-fixo";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});
const pinyon = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pinyon",
  display: "swap",
});
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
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
    <html lang="pt-BR" className={`${playfair.variable} ${montserrat.variable} ${pinyon.variable}`}>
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
        {/* Borda irregular de carimbo para as listras (decorativo). */}
        <svg width="0" height="0" aria-hidden focusable="false" className="absolute">
          <filter id="carimbo" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.02 0.4" numOctaves="2" seed="4" result="ruido" />
            <feDisplacementMap in="SourceGraphic" in2="ruido" scale="4" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
        <LenisProvider>{children}</LenisProvider>
        <WhatsappFixo />
      </body>
    </html>
  );
}
