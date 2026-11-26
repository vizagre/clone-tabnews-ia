import "./globals.css";

export const metadata = {
  title: "Em construção",
  description: "Estamos reconstruindo o portal de conteúdos de tecnologia.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
