import { Archivo, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const display = Archivo({ subsets: ["latin"], weight: ["300", "600", "700", "900"], variable: "--f-display" });
const body = Source_Sans_3({ subsets: ["latin"], variable: "--f-body" });

const title = "Eudy De Oleo | Cybersecurity";
const description = "Eudy De Oleo, profesional en formación enfocado en ciberseguridad. República Dominicana.";

export const metadata = {
  metadataBase: new URL("https://eudydeoleo.com"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", locale: "es_DO", type: "website" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable}`}>
      <body className="bg-paper font-sans text-lg text-ink antialiased">{children}</body>
    </html>
  );
}
