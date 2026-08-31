import type { Metadata } from "next";
import { Inter, Rajdhani, Share_Tech_Mono } from "next/font/google";
import Nav from "@/components/Nav";
import "./globals.css";

/** Same stack as otbox.github.io/portfolio and Projetos/portfolio */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const shareTech = Share_Tech_Mono({
  variable: "--font-share-tech",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "</dev> Otávio Cruz",
  description: "Portfólio de desenvolvimento de Otávio Marques Cruz",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      data-theme="dark"
      className={`${inter.variable} ${rajdhani.variable} ${shareTech.variable}`}
    >
      <body className="grid-bg antialiased">
        <Nav />
        <main id="page-container">{children}</main>
      </body>
    </html>
  );
}
