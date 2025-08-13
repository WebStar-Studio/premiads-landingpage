import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "PremiAds — Missões que viram prêmios e cashback em R$",
  description: "Participe de missões, ganhe Rifas para sorteios oficiais e Cashback em reais. Cadastre-se e comece hoje.",
  openGraph: {
    title: "PremiAds — Missões que viram prêmios e cashback em R$",
    description: "Participe de missões, ganhe Rifas para sorteios oficiais e Cashback em reais. Cadastre-se e comece hoje.",
    url: "https://premiads.com", // Replace with actual domain
    siteName: "PremiAds",
    images: [
      {
        url: "/og-image.png", // Assume this will be created in /public
        width: 1200,
        height: 630,
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PremiAds — Missões que viram prêmios e cashback em R$",
    description: "Participe de missões, ganhe Rifas para sorteios oficiais e Cashback em reais. Cadastre-se e comece hoje.",
    images: ["/og-image.png"], // Assume this will be created in /public
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "PremiAds",
  "url": "https://premiads.com", // Replace with actual domain
  "logo": "https://premiads.com/image.png", // Using existing logo
  "sameAs": []
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
