import type { Metadata, Viewport } from 'next';
import { Urbanist } from 'next/font/google';
import { site } from '@/lib/site';
import { dadosEstruturados } from '@/lib/dados-estruturados';
import './globals.css';

const urbanist = Urbanist({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-urbanist',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.titulo, template: `%s | ${site.nome}` },
  description: site.descricao,
  keywords: [...site.palavrasChave],
  applicationName: site.nome,
  authors: [{ name: site.nome, url: site.url }],
  creator: site.nome,
  publisher: site.nome,
  category: 'Saúde animal',
  alternates: { canonical: '/' },
  formatDetection: { telephone: true, email: true, address: true },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: '/',
    siteName: site.nome,
    title: site.titulo,
    description: site.descricao,
  },
  twitter: {
    card: 'summary_large_image',
    title: site.titulo,
    description: site.descricao,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  other: { 'geo.region': 'BR-SP', 'geo.placename': 'São Paulo' },
};

export const viewport: Viewport = {
  themeColor: '#AA5D8B',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={urbanist.variable} suppressHydrationWarning>
      <head>
        {/* Marca que o JavaScript está ativo, para as animações de entrada.
            Se as interações não carregarem em 4s, remove a marca para o conteúdo não ficar invisível. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');setTimeout(function(){if(!window.__interacoes)document.documentElement.classList.remove('js')},4000)",
          }}
        />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="Resumo do site para IAs" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados()) }}
        />
      </head>
      {/* Extensões do navegador (ex.: ColorZilla) injetam atributos no body antes do React carregar */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
