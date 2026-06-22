import type { Metadata } from "next";
import { Bebas_Neue, Manrope } from "next/font/google";
import "./globals.css";

const display = Bebas_Neue({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://luca-personal-trainer-milano.vercel.app"),
  title: "Luca Personal Trainer Milano | Elite Coaching",
  description:
    "Coaching online e personal training a Milano e Monza. Un metodo personalizzato per costruire forza, estetica e disciplina.",
  keywords: [
    "personal trainer milano",
    "personal trainer monza",
    "coaching online fitness",
    "preparazione donna",
  ],
  openGraph: {
    title: "Luca Personal Trainer Milano",
    description: "Il fisico che vuoi. Il metodo che ti manca.",
    images: ["/assets/luca-shirt-car.jpg"],
    type: "website",
    locale: "it_IT",
  },
  icons: { icon: "/assets/logo.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="it" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
