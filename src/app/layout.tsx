import type { Metadata, Viewport } from "next";
import { Manrope, Syne } from "next/font/google";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import "./globals.css";

const display = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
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
    "Hub estratégico de Comunicação, Marketing e Conteúdo B2B. Integramos estratégia, criatividade, gestão e execução com precisão e propósito.",
  openGraph: {
    title: "A Flecha Pro. | Estratégia. Direção. Propósito.",
    description:
      "Não somos uma agência. Somos o Hub que define o alvo e faz a flecha chegar ao centro.",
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
