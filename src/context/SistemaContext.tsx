"use client";

import React, { createContext, useContext, useState } from "react";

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
  usuario: { nome: string; cargo: string };
  setUsuario: React.Dispatch<React.SetStateAction<{ nome: string; cargo: string }>>;
  atualizarUsuario: (email?: string) => Promise<{ nome: string; cargo: string } | null>;
  produtos: Produto[];
  setProdutos: React.Dispatch<React.SetStateAction<Produto[]>>;
  adicionarProduto: (nome: string, gramatura: string, tipoUnidade: "fardos" | "kg", unidadesPorFardo: number, precoUnitario: number) => void;
  rotas: Rota[];
  adicionarRota: (nomeRota: string, entregador: string, diaSemana: any, dataSaida: string, itens: { produtoId: string; quantidade: number }[]) => void;
  registrarFechamentoRota: (rotaId: string, statusEntrega: "Entregue por Inteiro" | "Com Retorno", retornos: { produtoId: string; quantidadeRetornada: number }[], observacaoRetorno: string) => void;
  funcionarios: Funcionario[];
}

const SistemaContext = createContext<SistemaContextType | null>(null);

export function SistemaProvider({ children }: { children: React.ReactNode }) {
  const [usuario, setUsuario] = useState({ nome: "Isabela", cargo: "Gerência Financeira & Operacional" });

  const atualizarUsuario = async (_email?: string) => {
    // Simulação ou carregamento do perfil atual
    return usuario;
  };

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
    {
      id: "1",
      nome: "Felipe",
      cargo: "Diretor Operacional",
      departamento: "Diretoria",
      funcaoPrincipal: "Supervisão geral da fábrica, aprovação de rotas estratégicas, gestão de metas e acompanhamento de indicadores.",
      contato: "(14) 99811-1001",
    },
    {
      id: "2",
      nome: "Isabela",
      cargo: "Gerente Financeira & Faturamento",
      departamento: "Financeiro",
      funcaoPrincipal: "Fechamento financeiro semanal, conferência de boletos, controle de retornos líquidos e conciliação de caixa.",
      contato: "(14) 99811-1002",
    },
    {
      id: "3",
      nome: "Camila",
      cargo: "Analista Administrativa & RH",
      departamento: "Administrativo",
      funcaoPrincipal: "Gestão de cadastros no sistema, controle de escalas, suporte ao faturamento e atendimento corporativo.",
      contato: "(14) 99811-1003",
    },
    {
      id: "4",
      nome: "Luis",
      cargo: "Coordenador de Expedição",
      departamento: "Logística",
      funcaoPrincipal: "Montagem dos romaneios diários, conferência física de fardos e quilos antes do embarque e liberação dos veículos.",
      contato: "(14) 99811-1004",
    },
    {
      id: "5",
      nome: "Loislene",
      cargo: "Supervisora de Produção & Qualidade",
      departamento: "Produção",
      funcaoPrincipal: "Controle de forneada, padronização de gramaturas, empacotamento e garantia de qualidade dos biscoitos.",
      contato: "(14) 99811-1005",
    },
    {
      id: "6",
      nome: "Marcos",
      cargo: "Motorista Entregador",
      departamento: "Logística",
      funcaoPrincipal: "Execução das rotas de entrega de segunda a sexta, conferência junto aos clientes e registro de eventuais retornos.",
      contato: "(14) 99811-1006",
    },
    {
      id: "7",
      nome: "Joel",
      cargo: "Motorista Entregador",
      departamento: "Logística",
      funcaoPrincipal: "Transporte e distribuição de cargas regional, prestação de contas de romaneios e cuidado com a frota.",
      contato: "(14) 99811-1007",
    },
    {
      id: "8",
      nome: "Diego",
      cargo: "Auxiliar de Logística & Estoque",
      departamento: "Logística",
      funcaoPrincipal: "Separação de pedidos por sabor e gramatura, organização dos fardos no galpão e apoio no carregamento.",
      contato: "(14) 99811-1008",
    },
  ]);

  const [rotas, setRotas] = useState<Rota[]>([
    {
      id: "ROTA-001",
      nomeRota: "Rota Centro / Supermercados",
      entregador: "Marcos",
      diaSemana: "Segunda-feira",
      dataSaida: new Date().toISOString().split("T")[0],
      statusEntrega: "Entregue por Inteiro",
      itens: [
        { produtoId: "1", quantidade: 20, quantidadeRetornada: 0 },
        { produtoId: "3", quantidade: 15, quantidadeRetornada: 0 },
        { produtoId: "7", quantidade: 30, quantidadeRetornada: 0 },
      ],
    },
  ]);

  const adicionarProduto = (
    nome: string, 
    gramatura: string, 
    tipoUnidade: "fardos" | "kg", 
    unidadesPorFardo: number, 
    precoUnitario: number
  ) => {
    setProdutos((prev: Produto[]) => [
      ...prev, 
      { id: String(Date.now()), nome, gramatura, tipoUnidade, unidadesPorFardo, precoUnitario }
    ]);
  };

  const adicionarRota = (
    nomeRota: string, 
    entregador: string, 
    diaSemana: any, 
    dataSaida: string, 
    itens: { produtoId: string; quantidade: number }[]
  ) => {
    const nova: Rota = {
      id: `ROTA-00${rotas.length + 1}`,
      nomeRota,
      entregador,
      diaSemana,
      dataSaida,
      statusEntrega: "Em Rota",
      itens: itens.map((i) => ({ ...i, quantidadeRetornada: 0 })),
    };
    setRotas([nova, ...rotas]);
  };

  const registrarFechamentoRota = (
    rotaId: string, 
    statusEntrega: "Entregue por Inteiro" | "Com Retorno", 
    retornos: { produtoId: string; quantidadeRetornada: number }[], 
    observacaoRetorno: string
  ) => {
    setRotas(
      rotas.map((rota) => {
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
    <SistemaContext.Provider 
      value={{ 
        usuario, 
        setUsuario, 
        atualizarUsuario,
        produtos, 
        setProdutos, 
        adicionarProduto, 
        rotas, 
        adicionarRota, 
        registrarFechamentoRota, 
        funcionarios 
      }}
    >
      {children}
    </SistemaContext.Provider>
  );
}

export const useSistema = () => {
  const context = useContext(SistemaContext);
  if (!context) throw new Error("useSistema deve ser usado dentro de SistemaProvider");
  return context;
};