import "./globals.css";

export const metadata = {
  title: "Geolocalização com Next.js e Mapbox",
  description: "Um aplicativo web de exemplo utilizando Next.js e Mapbox para geolocalização",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
