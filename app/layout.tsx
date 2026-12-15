import type { Metadata, Viewport } from "next";
import { Archivo, Atkinson_Hyperlegible_Next } from "next/font/google";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/sections/Footer";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", display: "swap", axes: ["wdth"] });
const atkinson = Atkinson_Hyperlegible_Next({ subsets: ["latin"], variable: "--font-atkinson", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Zwembad Aarweide · Openluchtzwembad in Nieuwveen", template: "%s · Zwembad Aarweide" },
  description:
    "Openluchtzwembad Aarweide in Nieuwveen: drie buitenbaden, een grote glijbaan en een zonneweide. Openingstijden, tarieven en activiteiten.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#12305a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={`${archivo.variable} ${atkinson.variable}`}>
      <body>
                  <a href="#inhoud" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-sun focus:px-4 focus:py-2 focus:text-ink">
            Naar de inhoud
          </a>
          <Nav />
          <main id="inhoud">{children}</main>
          <Footer />
              </body>
    </html>
  );
}
