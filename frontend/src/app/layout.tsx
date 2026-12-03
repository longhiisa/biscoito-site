import "./globals.css";
import { SistemaProvider } from "@/context/SistemaContext";
import SistemaShell from "./SistemaShell";

export const metadata = {
  title: "Biscoitos Rodrigo | Sistema Executivo de Gestão",
  description: "Controle de Rotas, Faturamento, Retornos e Equipe",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="bg-[#FAF8F5] text-[#2C1E16] antialiased">
        <SistemaProvider>
          <SistemaShell>{children}</SistemaShell>
        </SistemaProvider>
      </body>
    </html>
  );
}
