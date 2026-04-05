export const metadata = {
  title: "Simulador Patrion Asset",
  description: "Bloco 1 - visual premium",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0, fontFamily: "Inter, Arial, sans-serif", background: "#07111f" }}>
        {children}
      </body>
    </html>
  );
}
