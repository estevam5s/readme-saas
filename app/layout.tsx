import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

import ChatwootLoader from "./ChatwootLoader";
const inter = Inter({ subsets: ['latin'], display: 'swap' });

const siteUrl = 'https://readmegen.ai';
const ogImage = `${siteUrl}/images/landing.webp`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'ReadmeGen · Gerador Inteligente de README.md com IA',
    template: '%s · ReadmeGen',
  },
  description:
    'Plataforma SaaS com IA que gera documentações profissionais para APIs, bibliotecas, microsserviços e projetos open source em segundos.',
  keywords: [
    'README generator',
    'gerador de README',
    'documentação com IA',
    'AI documentation',
    'API docs',
    'open source documentation',
    'gerador de documentação',
  ],
  authors: [{ name: 'ReadmeGen' }],
  creator: 'ReadmeGen',
  publisher: 'ReadmeGen',
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: siteUrl,
    title: 'ReadmeGen · Gerador Inteligente de README.md com IA',
    description:
      'Escreva documentações perfeitas em segundos utilizando IA. A IA analisa seu repositório e gera READMEs profissionais automaticamente.',
    siteName: 'ReadmeGen',
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: 'ReadmeGen — Gerador Inteligente de README.md com IA',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ReadmeGen · Gerador Inteligente de README.md com IA',
    description:
      'Escreva documentações perfeitas em segundos utilizando IA.',
    images: [ogImage],
    creator: '@readmegen',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-icon.png',
  },
  category: 'technology',
};

export const viewport = {
  themeColor: '#533afd',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'ReadmeGen',
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Web',
  description:
    'Plataforma SaaS com IA que gera documentações profissionais para APIs, bibliotecas, microsserviços e projetos open source.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    ratingCount: '48000',
  },
  publisher: {
    '@type': 'Organization',
    name: 'ReadmeGen',
    url: siteUrl,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={inter.className} suppressHydrationWarning>
        {children}
              <ChatwootLoader />
      </body>
    </html>
  );
}
