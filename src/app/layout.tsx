import "~/styles/globals.css";

import { type Metadata } from "next";
import { Geist } from "next/font/google";
import localFont from "next/font/local";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "Sol de Mate — Todo para tu ritual matero",
  description:
    "Mates, materas, termos y accesorios de calidad para disfrutar cada momento. Envíos a todo el país.",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const rocaOne = localFont({
  src: "./fonts/RocaOne-Regular.ttf",
  variable: "--font-roca-one",
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${geist.variable} ${rocaOne.variable}`}
    >
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
