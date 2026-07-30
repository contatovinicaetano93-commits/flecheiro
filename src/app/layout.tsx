import type { Metadata, Viewport } from "next";
import { Lato, Manrope } from "next/font/google";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import "./globals.css";

const display = Lato({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["700", "900"],
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aflechapro.com.br"),
  title: {
    default: "A Flecha Pro. | Estratégia. Direção. Propósito.",
    template: "%s | A Flecha Pro.",
  },
  description:
    "Hub estratégica de Comunicação, Marketing e Conteúdo B2B. Damos direção a empresas que desejam prosperar com verdade, ética e intenção.",
  openGraph: {
    title: "A Flecha Pro. | Estratégia. Direção. Propósito.",
    description:
      "Comunicar não é falar mais. É falar com direção. Somos a Hub que define o alvo e faz a flecha chegar ao centro.",
    type: "website",
    images: ["/brand/og.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0c0c",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-void text-ink">
        <div className="grain" aria-hidden />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
