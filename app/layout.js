import "./globals.css";

export const metadata = {
  title: "Opções",
  description: "Lista de opções",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}