import type { Metadata, Viewport } from "next";
import { Fredoka, Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloatingButton } from "@/components/layout/WhatsAppFloatingButton";
import { JsonLdSchema } from "@/components/seo/JsonLdSchema";
import { palavrasChave, site } from "@/data/site";
import "./globals.css";

const fredoka = Fredoka({
  subsets: ["latin"],
  variable: "--font-fredoka",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const defaultTitle =
  "Cássio Festas | Aluguel de Brinquedos para Festas no DF e Entorno";

const ogImage = {
  url: "/images/og-cassio-festas.jpg",
  width: 1200,
  height: 630,
  alt: "Cássio Festas — brinquedos e estrutura para festas no DF e Entorno",
};

export const metadata: Metadata = {
  ...(site.url ? { metadataBase: new URL(site.url) } : {}),
  title: {
    default: defaultTitle,
    template: "%s | Cássio Festas",
  },
  description: site.description,
  keywords: palavrasChave,
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  applicationName: site.name,
  category: "festas e eventos",
  ...(site.url ? { alternates: { canonical: "/" } } : {}),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.name,
    title: defaultTitle,
    description: site.description,
    ...(site.url ? { url: "/", images: [ogImage] } : {}),
  },
  twitter: {
    card: site.url ? "summary_large_image" : "summary",
    title: defaultTitle,
    description: site.description,
    ...(site.url ? { images: [ogImage.url] } : {}),
  },
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
};

export const viewport: Viewport = {
  themeColor: site.themeColor,
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${fredoka.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-ink">
        <a href="#conteudo" className="skip-link">
          Pular para o conteúdo
        </a>
        <Header />
        <main id="conteudo" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppFloatingButton />
        <JsonLdSchema />
      </body>
    </html>
  );
}
