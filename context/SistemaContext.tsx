"use client";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { createClient as createSupabaseBrowserClient } from "@/lib/supabase/client";

export interface Usuario {
  id: string;
  nome: string;
  email: string;
  cargo: string;
  role: "admin" | "usuario";
}

export interface Produto {
  id: string;
  nome: string;
  gramatura: string;
  tipoUnidade: "fardos" | "kg";
  unidadesPorFardo: number;
  precoUnitario: number;
}

export interface ItemRota {
  produtoId: string;
  quantidade: number;
  quantidadeRetornada: number;
}

export interface Rota {
  id: string;
  nomeRota: string;
  entregador: string;
  diaSemana: "Segunda-feira" | "Terça-feira" | "Quarta-feira" | "Quinta-feira" | "Sexta-feira";
  dataSaida: string;
  statusEntrega: "Em Rota" | "Entregue por Inteiro" | "Com Retorno";
  observacaoRetorno?: string;
  itens: ItemRota[];
}

export interface Funcionario {
  id: string;
  nome: string;
  cargo: string;
  departamento: string;
  funcaoPrincipal: string;
  contato: string;
}

interface SistemaContextType {
  usuario: Usuario | null;
  atualizarUsuario: (login?: string) => Promise<Usuario | null>;
  limparUsuario: () => void;
  produtos: Produto[];
  setProdutos: React.Dispatch<React.SetStateAction<Produto[]>>;
  adicionarProduto: (nome: string, gramatura: string, tipoUnidade: "fardos" | "kg", unidadesPorFardo: number, precoUnitario: number) => void;
  rotas: Rota[];
  adicionarRota: (nomeRota: string, entregador: string, diaSemana: Rota["diaSemana"], dataSaida: string, itens: { produtoId: string; quantidade: number }[]) => void;
  registrarFechamentoRota: (rotaId: string, statusEntrega: "Entregue por Inteiro" | "Com Retorno", retornos: { produtoId: string; quantidadeRetornada: number }[], observacaoRetorno: string) => void;
  funcionarios: Funcionario[];
}

const SistemaContext = createContext<SistemaContextType | null>(null);
const modoDemonstracao = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

export function SistemaProvider({ children }: { children: React.ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);

  const buscarUsuario = useCallback(async () => {
    if (modoDemonstracao) {
      return {
        id: "demo-user",
        nome: "Usuário de demonstração",
        email: "demo@local",
        cargo: "Acesso de demonstração",
        role: "usuario" as const,
      };
    }

    const supabase = createSupabaseBrowserClient();
    const { data: { user }, error: userError } = await supabase.auth.getUser();

    if (userError) throw userError;
    if (!user) return null;

    const { data: perfil, error: perfilError } = await supabase
      .from("profiles")
      .select("id, nome, email, cargo, role")
      .eq("id", user.id)
      .single();

    if (perfilError) throw perfilError;
    return perfil;
  }, []);

  const atualizarUsuario = useCallback(async (login?: string) => {
    const perfil = modoDemonstracao
      ? {
          id: "demo-user",
          nome: login?.trim() || "Usuário de demonstração",
          email: login?.trim() || "demo@local",
          cargo: "Acesso de demonstração",
          role: "usuario" as const,
        }
      : await buscarUsuario();
    setUsuario(perfil);
    return perfil;
  }, [buscarUsuario]);

  useEffect(() => {
    let ativo = true;

    void buscarUsuario()
      .then((perfil) => {
        if (ativo) setUsuario(perfil);
      })
      .catch((error: unknown) => {
        console.error("Não foi possível carregar o perfil autenticado:", error);
      });

    return () => {
      ativo = false;
    };
  }, [buscarUsuario]);

  const [produtos, setProdutos] = useState<Produto[]>([
    { id: "1", nome: "Lanchinho", gramatura: "35g", tipoUnidade: "fardos", unidadesPorFardo: 30, precoUnitario: 45.0 },
    { id: "2", nome: "Biscoito Tradicional 50g", gramatura: "50g", tipoUnidade: "fardos", unidadesPorFardo: 25, precoUnitario: 52.0 },
    { id: "3", nome: "Rodriguitos (Cebola e Salsa)", gramatura: "60g", tipoUnidade: "fardos", unidadesPorFardo: 20, precoUnitario: 58.0 },
    { id: "4", nome: "Juninho", gramatura: "100g", tipoUnidade: "fardos", unidadesPorFardo: 20, precoUnitario: 68.0 },
    { id: "5", nome: "Biscoito Tradicional 150g", gramatura: "150g", tipoUnidade: "fardos", unidadesPorFardo: 15, precoUnitario: 75.0 },
    { id: "6", nome: "Rodrigão", gramatura: "500g", tipoUnidade: "fardos", unidadesPorFardo: 10, precoUnitario: 95.0 },
    { id: "7", nome: "Dedinho (Granel)", gramatura: "Kg", tipoUnidade: "kg", unidadesPorFardo: 1, precoUnitario: 18.5 },
  ]);

  const [funcionarios] = useState<Funcionario[]>([
    { id: "1", nome: "Dona Maria Rodrigo", cargo: "Diretora Executiva", departamento: "Diretoria", funcaoPrincipal: "Gestão estratégica, expansão de mercado e supervisão geral.", contato: "(14) 99888-1111" },
    { id: "2", nome: "Clara Financeira", cargo: "Gerente Administrativa & Financeira", departamento: "Financeiro / Faturamento", funcaoPrincipal: "Controle de faturamento por rota, fluxo de caixa, custos e aprovação de pagamentos.", contato: "(14) 99888-2222" },
    { id: "3", nome: "Carlos Silva", cargo: "Motorista Entregador Sênior", departamento: "Logística", funcaoPrincipal: "Responsável pelas entregas da Rota Centro e grandes supermercados.", contato: "(14) 99888-3333" },
    { id: "4", nome: "Marcos Oliveira", cargo: "Entregador e Conferente", departamento: "Logística", funcaoPrincipal: "Execução das rotas de padarias na Zona Sul e conferência de retornos.", contato: "(14) 99888-4444" },
    { id: "5", nome: "Isabela", cargo: "Auxiliar de Logística & Marketing", departamento: "Operações", funcaoPrincipal: "Operacionalização do sistema de rotas, relatórios semanais e marketing digital.", contato: "(14) 99888-5555" },
  ]);

  const [rotas, setRotas] = useState<Rota[]>([
    {
      id: "ROTA-001",
      nomeRota: "Rota Centro / Supermercados",
      entregador: "Carlos Silva",
      diaSemana: "Segunda-feira",
      dataSaida: "2026-06-08",
      statusEntrega: "Entregue por Inteiro",
      itens: [
        { produtoId: "1", quantidade: 20, quantidadeRetornada: 0 },
        { produtoId: "3", quantidade: 15, quantidadeRetornada: 0 },
        { produtoId: "7", quantidade: 30, quantidadeRetornada: 0 },
      ],
    },
  ]);

  const adicionarProduto = (nome: string, gramatura: string, tipoUnidade: "fardos" | "kg", unidadesPorFardo: number, precoUnitario: number) => {
    setProdutos((prev: Produto[]) => [...prev, { id: String(Date.now()), nome, gramatura, tipoUnidade, unidadesPorFardo, precoUnitario }]);
  };

  const adicionarRota = (nomeRota: string, entregador: string, diaSemana: Rota["diaSemana"], dataSaida: string, itens: { produtoId: string; quantidade: number }[]) => {
    const nova: Rota = {
      id: `ROTA-00${rotas.length + 1}`,
      nomeRota,
      entregador,
      diaSemana,
      dataSaida,
      statusEntrega: "Em Rota",
      itens: itens.map((i) => ({ ...i, quantidadeRetornada: 0 })),
    };
    setRotas((prev) => [nova, ...prev]);
  };

  const registrarFechamentoRota = (rotaId: string, statusEntrega: "Entregue por Inteiro" | "Com Retorno", retornos: { produtoId: string; quantidadeRetornada: number }[], observacaoRetorno: string) => {
    setRotas((prev) =>
      prev.map((rota) => {
        if (rota.id !== rotaId) return rota;
        return {
          ...rota,
          statusEntrega,
          observacaoRetorno,
          itens: rota.itens.map((item) => {
            const ret = retornos.find((r) => r.produtoId === item.produtoId);
            return {
              ...item,
              quantidadeRetornada: statusEntrega === "Entregue por Inteiro" ? 0 : ret ? ret.quantidadeRetornada : 0,
            };
          }),
        };
      })
    );
  };

  return (
    <SistemaContext.Provider value={{ usuario, atualizarUsuario, limparUsuario: () => setUsuario(null), produtos, setProdutos, adicionarProduto, rotas, adicionarRota, registrarFechamentoRota, funcionarios }}>
      {children}
    </SistemaContext.Provider>
  );
}

export const useSistema = () => {
  const context = useContext(SistemaContext);
  if (!context) throw new Error("useSistema deve ser usado dentro de SistemaProvider");
  return context;
};
