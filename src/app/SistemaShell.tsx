"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  BarChart3,
  Calculator,
  LayoutDashboard,
  LogOut,
  Package,
  Percent,
  PlusCircle,
  Truck,
  Users,
} from "lucide-react";
import { useSistema } from "@/context/SistemaContext";
import { createClient as createSupabaseBrowserClient } from "@/lib/supabase/client";

const modoDemonstracao = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

export default function SistemaShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { usuario, limparUsuario } = useSistema();
  const [erroSaida, setErroSaida] = useState("");

  const navLinkClassName = (href: string) => {
    const isActive = pathname === href;
    return `flex items-center gap-3 px-4 py-3 rounded-xl text-sm ${
      isActive
        ? "bg-[#D99B26] text-[#2C1E16] font-bold shadow-md"
        : "text-[#FAF8F5] font-medium"
    }`;
  };

  if (pathname === "/login" || pathname === "/conta/definir-senha") {
    return <main className="min-h-screen">{children}</main>;
  }

  const sair = async () => {
    setErroSaida("");
    if (modoDemonstracao) {
      limparUsuario();
      router.replace("/login");
      router.refresh();
      return;
    }

    const { error } = await createSupabaseBrowserClient().auth.signOut();
    if (error) {
      console.error("Não foi possível encerrar a sessão:", error);
      setErroSaida("Não foi possível sair. Tente novamente.");
      return;
    }

    limparUsuario();
    router.replace("/login");
    router.refresh();
  };

  return (
    <div className="flex min-h-screen">
      <aside className="w-72 bg-[#2C1E16] text-[#FAF8F5] flex flex-col justify-between p-6 shadow-2xl print:hidden border-r border-[#4A3528]">
        <div>
          <div className="border-b border-[#4A3528] pb-6 mb-6">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#E53935] inline-block"></span>
              <span className="text-xs uppercase tracking-widest text-[#D99B26] font-bold">Biscoitos Rodrigo</span>
            </div>
            <h1 className="text-xl font-serif font-bold text-white mt-2">Painel Executivo</h1>
          </div>

          <nav className="space-y-1.5">
            <Link href="/painel" aria-current={pathname === "/painel" ? "page" : undefined} className={navLinkClassName("/painel")}>
              <LayoutDashboard className="w-5 h-5" />
              Visão Geral (Diretoria)
            </Link>
            <Link href="/rotas/nova" aria-current={pathname === "/rotas/nova" ? "page" : undefined} className={navLinkClassName("/rotas/nova")}>
              <PlusCircle className="w-5 h-5" />
              Lançar Nova Rota
            </Link>
            <Link href="/rotas" aria-current={pathname === "/rotas" ? "page" : undefined} className={navLinkClassName("/rotas")}>
              <Truck className="w-5 h-5" />
              Rotas (Seg a Sex) & Retornos
            </Link>
            <Link href="/consolidacao" aria-current={pathname === "/consolidacao" ? "page" : undefined} className={navLinkClassName("/consolidacao")}>
              <Calculator className="w-5 h-5" />
              Romaneio de Carga
            </Link>
            <Link href="/boletos" aria-current={pathname === "/boletos" ? "page" : undefined} className={navLinkClassName("/boletos")}>
              <Percent className="w-5 h-5" />
              Cálculo de Boletos
            </Link>
            <Link href="/relatorios" aria-current={pathname === "/relatorios" ? "page" : undefined} className={navLinkClassName("/relatorios")}>
              <BarChart3 className="w-5 h-5" />
              Relatório Financeiro & Semanal
            </Link>
            <Link href="/equipe" aria-current={pathname === "/equipe" ? "page" : undefined} className={navLinkClassName("/equipe")}>
              <Users className="w-5 h-5" />
              Equipe & Funções (RH)
            </Link>
            <Link href="/cadastros" aria-current={pathname === "/cadastros" ? "page" : undefined} className={navLinkClassName("/cadastros")}>
              <Package className="w-5 h-5" />
              Catálogo & Gramaturas
            </Link>
            {usuario?.role === "admin" && (
              <Link href="/usuarios/novo" aria-current={pathname === "/usuarios/novo" ? "page" : undefined} className={navLinkClassName("/usuarios/novo")}>
                <Users className="w-5 h-5" />
                Cadastrar pessoa
              </Link>
            )}
          </nav>
        </div>

        <div className="border-t border-[#4A3528] pt-4">
          {usuario && (
            <div className="mb-4 px-2">
              <p className="text-sm font-bold text-white">{usuario.nome}</p>
              <p className="text-xs text-amber-200">{usuario.cargo}</p>
            </div>
          )}
          {erroSaida && <p role="alert" className="text-xs text-red-300 mb-3">{erroSaida}</p>}
          <button onClick={sair} className="flex items-center gap-2 px-2 text-xs text-amber-200 hover:text-white transition">
            <LogOut className="w-4 h-4" />
            Sair
          </button>
        </div>
      </aside>

      <main className="flex-1 p-8 overflow-y-auto">{children}</main>
    </div>
  );
}
