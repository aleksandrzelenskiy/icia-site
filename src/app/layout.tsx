import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://icia.pro"),
  title:
    "ICIA — ассоциация инсталляторов сотовой связи и операционная платформа для телеком-проектов",
  description:
    "Профессиональная ассоциация организаций, проектировщиков, монтажников и инженеров в сфере строительства, модернизации и обслуживания объектов сотовой связи. Единые стандарты качества и безопасности, прозрачная приемка, поддержка сообщества и цифровая платформа WS ICIA для управления проектами, задачами, документами, оборудованием и фотоотчетами.",
  openGraph: {
    title:
      "ICIA — ассоциация инсталляторов сотовой связи и операционная платформа для телеком-проектов",
    description:
      "Профессиональная ассоциация организаций, проектировщиков, монтажников и инженеров в сфере строительства, модернизации и обслуживания объектов сотовой связи.",
    type: "website",
    images: ["/hero-parallax.jpg"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Open+Sans:ital,wght@0,300..800;1,300..800&family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&family=Roboto:ital,wght@0,100..900;1,100..900&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
