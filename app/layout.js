import "./globals.css";

export const metadata = {
  title: "Eudy De Oleo | Cloud Security",
  description:
    "Portafolio profesional de Eudy De Oleo, enfocado en computación en la nube, seguridad cloud e infraestructura tecnológica.",
  keywords: [
    "Eudy De Oleo",
    "Cloud Security",
    "Cloud Computing",
    "Cybersecurity",
    "AWS",
    "Linux",
    "Virtualización",
  ],
  authors: [{ name: "Eudy De Oleo" }],
  icons: {
    icon: [{ url: "/eudy.png", type: "image/png" }],
    shortcut: ["/eudy.png"],
    apple: [{ url: "/eudy.png", type: "image/png" }],
  },
  openGraph: {
    title: "Eudy De Oleo | Cloud Security",
    description:
      "Portafolio profesional enfocado en seguridad de infraestructura cloud.",
    type: "website",
    images: ["/eudy.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
