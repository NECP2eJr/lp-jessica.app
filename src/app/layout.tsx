import type { Metadata } from "next";
import { Nunito, Poppins, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["400", "600", "700", "800"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mundo da Sandrinha",
  description: "Aprender sobre Diabetes nunca foi tão divertido!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={cn("h-full", "antialiased", "scroll-smooth", nunito.variable, poppins.variable, "font-sans", inter.variable)}
    >
      <body className="min-h-full flex flex-col font-poppins text-text-main bg-secondary">
        {children}
      </body>
    </html>
  );
}

