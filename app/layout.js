const siteUrl = new URL("https://eudydeoleo.com");

export const metadata = {
  metadataBase: siteUrl,
  title: {
    default: "Eudy De Oleo | Cloud Security",
    template: "%s | Eudy De Oleo",
  },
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
  creator: "Eudy De Oleo",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/eudy.png", type: "image/png" }],
    shortcut: ["/eudy.png"],
    apple: [{ url: "/eudy.png", type: "image/png" }],
  },
  openGraph: {
    title: "Eudy De Oleo | Cloud Security",
    description:
      "Portafolio profesional enfocado en seguridad de infraestructura cloud.",
    url: siteUrl,
    siteName: "Eudy De Oleo",
    locale: "es_DO",
    type: "website",
    images: [{ url: "/eudy.png", alt: "Eudy De Oleo" }],
  },
  twitter: {
    card: "summary",
    title: "Eudy De Oleo | Cloud Security",
    description:
      "Portafolio profesional enfocado en seguridad de infraestructura cloud.",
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
