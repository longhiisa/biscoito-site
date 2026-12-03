"use client";

import { useMemo, useState } from "react";
import { useSistema } from "@/context/SistemaContext";
import {
  Users,
  Shield,
  Briefcase,
  Phone,
  Building2,
  Search,
  Sparkles,
  UserCheck,
  Filter,
} from "lucide-react";

interface FuncionarioItem {
  id: string;
  nome: string;
  cargo: string;
  departamento: string;
  contato: string;
  funcaoPrincipal: string;
}

const EQUIPE_PADRAO: FuncionarioItem[] = [
  {
    id: "func-1",
    nome: "Felipe",
    cargo: "Diretor Operacional",
    departamento: "Diretoria",
    contato: "(14) 99811-1001",
    funcaoPrincipal: "Supervisão geral da fábrica, aprovação de rotas estratégicas, gestão de metas e acompanhamento de indicadores.",
  },
  {
    id: "func-2",
    nome: "Isabela",
    cargo: "Gerente Financeira & Faturamento",
    departamento: "Financeiro",
    contato: "(14) 99811-1002",
    funcaoPrincipal: "Fechamento financeiro semanal, conferência de boletos, controle de retornos líquidos e conciliação de caixa.",
  },
  {
    id: "func-3",
    nome: "Camila",
    cargo: "Analista Administrativa & RH",
    departamento: "Administrativo",
    contato: "(14) 99811-1003",
    funcaoPrincipal: "Gestão de cadastros no sistema, controle de escalas, suporte ao faturamento e atendimento corporativo.",
  },
  {
    id: "func-4",
    nome: "Luis",
    cargo: "Coordenador de Expedição",
    departamento: "Logística",
    contato: "(14) 99811-1004",
    funcaoPrincipal: "Montagem dos romaneios diários, conferência física de fardos e quilos antes do embarque e liberação dos veículos.",
  },
  {
    id: "func-5",
    nome: "Loislene",
    cargo: "Supervisora de Produção & Qualidade",
    departamento: "Produção",
    contato: "(14) 99811-1005",
    funcaoPrincipal: "Controle de forneada, padronização de gramaturas, empacotamento e garantia de qualidade dos biscoitos.",
  },
  {
    id: "func-6",
    nome: "Marcos",
    cargo: "Motorista Entregador",
    departamento: "Logística",
    contato: "(14) 99811-1006",
    funcaoPrincipal: "Execução das rotas de entrega de segunda a sexta, conferência junto aos clientes e registro de eventuais retornos.",
  },
  {
    id: "func-7",
    nome: "Joel",
    cargo: "Motorista Entregador",
    departamento: "Logística",
    contato: "(14) 99811-1007",
    funcaoPrincipal: "Transporte e distribuição de cargas regionais, prestação de contas de romaneios e cuidado com a frota.",
  },
  {
    id: "func-8",
    nome: "Diego",
    cargo: "Auxiliar de Logística & Estoque",
    departamento: "Logística",
    contato: "(14) 99811-1008",
    funcaoPrincipal: "Separação de pedidos por sabor e gramatura, organização dos fardos no galpão e apoio no carregamento.",
  },
];

function obterIniciais(nome: string) {
  const partes = nome.trim().split(/\s+/);
  if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase();
  return (partes[0][0] + partes[partes.length - 1][0]).toUpperCase();
}

export default function GestaoEquipe() {
  const { funcionarios } = useSistema();
  const [busca, setBusca] = useState("");
  const [departamentoFiltro, setDepartamentoFiltro] = useState("Todos");

  const listaBase: FuncionarioItem[] =
    funcionarios && funcionarios.length > 0 ? funcionarios : EQUIPE_PADRAO;

  const departamentos = useMemo(() => {
    const unicos = Array.from(new Set(listaBase.map((f) => f.departamento).filter(Boolean)));
    return ["Todos", ...unicos];
  }, [listaBase]);

  const funcionariosFiltrados = useMemo(() => {
    return listaBase.filter((func) => {
      const bateDepto =
        departamentoFiltro === "Todos" || func.departamento === departamentoFiltro;
      const termo = busca.toLowerCase().trim();
      const bateBusca =
        !termo ||
        func.nome.toLowerCase().includes(termo) ||
        func.cargo.toLowerCase().includes(termo) ||
        func.funcaoPrincipal.toLowerCase().includes(termo);

      return bateDepto && bateBusca;
    });
  }, [listaBase, departamentoFiltro, busca]);

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      {/* Cabeçalho Institucional */}
      <header className="relative overflow-hidden rounded-3xl border border-[#EADFCB] bg-white shadow-xl shadow-[#2C1E16]/[0.04]">
        <div
          className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#2C1E16] via-[#D99B26] to-[#E53935]"
          aria-hidden
        />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 p-8 sm:p-10">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#D99B26]/10 text-[#B97F12] shadow-2xs">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#E53935]/10 text-[#E53935] text-[11px] font-bold uppercase tracking-wider mb-2">
                <Shield className="w-3.5 h-3.5" /> Recursos Humanos &amp; Governança
              </div>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#2C1E16] tracking-tight">
                Quadro de Funcionários e Atribuições
              </h1>
              <p className="text-sm text-[#7A6858] mt-1.5 max-w-2xl leading-relaxed">
                Visualização oficial para a Diretoria e Gerência Financeira sobre a estrutura da equipe e as responsabilidades diárias de cada colaborador.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-[#FAF6F0] border border-[#EADFCB] px-5 py-3.5 rounded-2xl self-start md:self-center shrink-0">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2C1E16] text-[#D99B26]">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#8C7A6B]">
                Equipe Ativa
              </span>
              <span className="text-lg font-extrabold text-[#2C1E16] tabular-nums">
                {listaBase.length} colaboradores
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Barra de Busca e Filtros */}
      <section className="bg-white p-5 sm:p-6 rounded-3xl shadow-sm border border-[#EADFCB] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Campo de Pesquisa */}
        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-[#9E8B7A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar por nome, cargo ou função..."
            className="w-full rounded-xl border border-[#DFD3C3] bg-[#FDFBF7] pl-10 pr-4 py-2.5 text-sm text-[#2C1E16] placeholder:text-[#A89888] outline-none transition focus:bg-white focus:border-[#D99B26] focus:ring-4 focus:ring-[#D99B26]/15"
          />
        </div>

        {/* Filtros por Departamento */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#8C7A6B] mr-1">
            <Filter className="w-3.5 h-3.5 text-[#D99B26]" /> Setor:
          </span>
          {departamentos.map((depto) => (
            <button
              key={depto}
              type="button"
              onClick={() => setDepartamentoFiltro(depto)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                departamentoFiltro === depto
                  ? "bg-[#2C1E16] text-[#D99B26] shadow-sm"
                  : "bg-[#FAF6F0] text-[#5C4938] border border-[#EADFCB] hover:bg-[#F2EADE]"
              }`}
            >
              {depto}
            </button>
          ))}
        </div>
      </section>

      {/* Grade de Colaboradores */}
      {funcionariosFiltrados.length === 0 ? (
        <div className="bg-white p-12 rounded-3xl text-center border border-[#EADFCB] shadow-xs">
          <p className="text-sm font-bold text-[#2C1E16]">Nenhum colaborador encontrado</p>
          <p className="text-xs text-[#8C7A6B] mt-1">
            Tente ajustar os termos de busca ou selecione outro departamento acima.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {funcionariosFiltrados.map((func) => (
            <article
              key={func.id}
              className="group bg-white p-6 sm:p-7 rounded-3xl shadow-sm border border-[#EADFCB] flex flex-col justify-between space-y-5 relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-[#D99B26]/50"
            >
              {/* Barra lateral dourada */}
              <div
                className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-[#D99B26] to-[#B97F12]"
                aria-hidden
              />

              <div>
                {/* Topo do Card: Departamento e Contato */}
                <div className="flex flex-wrap justify-between items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-3 py-1 bg-[#FFF8E8] text-[#B97F12] rounded-lg border border-[#F0DDB0]">
                    <Building2 className="w-3.5 h-3.5" />
                    {func.departamento}
                  </span>

                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7A6858] bg-[#FAF6F0] px-3 py-1 rounded-lg border border-[#EFE6D5] tabular-nums">
                    <Phone className="w-3.5 h-3.5 text-[#D99B26]" />
                    {func.contato}
                  </span>
                </div>

                {/* Identificação com Avatar */}
                <div className="flex items-center gap-4 mt-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#2C1E16] text-[#F3C669] font-serif font-bold text-base shadow-sm group-hover:scale-105 transition-transform">
                    {obterIniciais(func.nome)}
                  </div>
                  <div>
                    <h2 className="text-xl font-serif font-bold text-[#2C1E16] group-hover:text-[#B97F12] transition-colors">
                      {func.nome}
                    </h2>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#E53935] mt-0.5">
                      {func.cargo}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bloco de Atribuições */}
              <div className="bg-[#FDFBF7] p-4 rounded-2xl border border-[#EFE6D5] space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A6858] flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-[#D99B26]" />
                  <span>Atribuições no dia a dia:</span>
                </span>
                <p className="text-xs sm:text-[13px] text-[#2C1E16] leading-relaxed font-medium">
                  {func.funcaoPrincipal}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}