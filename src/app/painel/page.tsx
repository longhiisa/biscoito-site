"use client";

import { useEffect, useMemo, useState, type ComponentType, type ReactNode } from "react";
import Link from "next/link";
import {
  Truck,
  PackageCheck,
  BarChart3,
  Users,
  ArrowUpRight,
  ShieldCheck,
  TrendingUp,
  Undo2,
  CalendarDays,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { useSistema } from "@/context/SistemaContext";

/* -------------------------------------------------------------------------- */
/*  Tipos auxiliares                                                          */
/* -------------------------------------------------------------------------- */

type IconType = ComponentType<{ className?: string }>;

type Accent = "amber" | "emerald" | "red" | "stone";

const ACCENTS: Record<Accent, { bar: string; icon: string; chip: string; glow: string }> = {
  amber: {
    bar: "bg-[#D99B26]",
    icon: "bg-[#FFF6E3] text-[#B97F12]",
    chip: "text-[#B97F12]",
    glow: "group-hover:border-[#D99B26]/50 group-hover:shadow-[#D99B26]/10",
  },
  emerald: {
    bar: "bg-emerald-600",
    icon: "bg-emerald-50 text-emerald-700",
    chip: "text-emerald-700",
    glow: "group-hover:border-emerald-600/50 group-hover:shadow-emerald-600/10",
  },
  red: {
    bar: "bg-[#E53935]",
    icon: "bg-red-50 text-[#E53935]",
    chip: "text-[#E53935]",
    glow: "group-hover:border-[#E53935]/50 group-hover:shadow-[#E53935]/10",
  },
  stone: {
    bar: "bg-[#2C1E16]",
    icon: "bg-stone-100 text-[#2C1E16]",
    chip: "text-[#2C1E16]",
    glow: "group-hover:border-[#2C1E16]/50 group-hover:shadow-stone-900/10",
  },
};

/* -------------------------------------------------------------------------- */
/*  Componentes de apresentação                                               */
/* -------------------------------------------------------------------------- */

function KpiCard({
  label,
  value,
  hint,
  icon: Icon,
  accent,
  featured = false,
}: {
  label: string;
  value: ReactNode;
  hint: string;
  icon: IconType;
  accent: Accent;
  featured?: boolean;
}) {
  const a = ACCENTS[accent];

  return (
    <article
      className={[
        "relative overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
        featured
          ? "border-[#2C1E16] bg-gradient-to-br from-[#2C1E16] to-[#3E2B20] text-white shadow-lg shadow-[#2C1E16]/20"
          : "border-[#EADFCB] bg-white shadow-xs shadow-[#2C1E16]/5",
      ].join(" ")}
    >
      <span className={`absolute inset-y-0 left-0 w-1.5 ${a.bar}`} aria-hidden />
      
      <div className="flex items-start justify-between gap-3">
        <p
          className={[
            "text-[11px] font-bold uppercase tracking-[0.14em]",
            featured ? "text-[#F3C669]" : "text-[#7A6858]",
          ].join(" ")}
        >
          {label}
        </p>
        <span
          className={[
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl shadow-xs",
            featured ? "bg-white/10 text-[#F3C669]" : a.icon,
          ].join(" ")}
        >
          <Icon className="h-5 w-5" />
        </span>
      </div>

      <div className="mt-5">
        <p
          className={[
            "text-3xl font-extrabold leading-none tracking-tight tabular-nums",
            featured ? "text-white" : "text-[#2C1E16]",
          ].join(" ")}
        >
          {value}
        </p>
        <p className={["mt-2 text-xs font-medium", featured ? "text-white/70" : "text-[#8C7A6B]"].join(" ")}>
          {hint}
        </p>
      </div>
    </article>
  );
}

function ActionCard({
  href,
  step,
  title,
  description,
  icon: Icon,
  accent,
}: {
  href: string;
  step: string;
  title: string;
  description: string;
  icon: IconType;
  accent: Accent;
}) {
  const a = ACCENTS[accent];

  return (
    <Link
      href={href}
      className={`group relative flex flex-col justify-between rounded-2xl border border-[#EADFCB] bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${a.glow} focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B26] focus-visible:ring-offset-2`}
    >
      <div className="flex items-start justify-between">
        <span className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-xs transition-transform group-hover:scale-110 ${a.icon}`}>
          <Icon className="h-6 w-6" />
        </span>
        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#EADFCB] text-[#8C7A6B] transition-all group-hover:border-[#2C1E16] group-hover:bg-[#2C1E16] group-hover:text-white shadow-2xs">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      <div className="mt-8">
        <p className={`text-[11px] font-bold uppercase tracking-[0.14em] ${a.chip}`}>
          {step}
        </p>
        <h3 className="mt-1.5 text-lg font-bold text-[#2C1E16] group-hover:text-[#D99B26] transition-colors">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#7A6858]">{description}</p>
      </div>

      <div className="mt-6 pt-4 border-t border-[#F2EADE] flex items-center gap-2 text-xs font-bold text-[#2C1E16] group-hover:text-[#D99B26] transition-colors">
        <span>Acessar painel</span>
        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
      </div>
    </Link>
  );
}

/* -------------------------------------------------------------------------- */
/*  Página                                                                    */
/* -------------------------------------------------------------------------- */

export default function Dashboard() {
  const { usuario, rotas, produtos, funcionarios } = useSistema();

  const [hoje, setHoje] = useState("");
  useEffect(() => {
    setHoje(
      new Date().toLocaleDateString("pt-BR", {
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
    );
  }, []);

  const { totalFardosSaida, totalKgSaida, faturamentoLiquido, taxaRetorno } = useMemo(() => {
    const porId = new Map((produtos ?? []).map((p) => [p.id, p]));

    let fardos = 0;
    let kg = 0;
    let faturamento = 0;
    let enviado = 0;
    let retornado = 0;

    for (const rota of rotas ?? []) {
      for (const item of rota.itens ?? []) {
        const prod = porId.get(item.produtoId);

        if (prod?.tipoUnidade === "fardos") fardos += item.quantidade;
        if (prod?.tipoUnidade === "kg") kg += item.quantidade;

        const liquido = item.quantidade - item.quantidadeRetornada;
        faturamento += liquido * (prod?.precoUnitario || 0);

        enviado += item.quantidade;
        retornado += item.quantidadeRetornada;
      }
    }

    return {
      totalFardosSaida: fardos,
      totalKgSaida: kg,
      faturamentoLiquido: faturamento,
      taxaRetorno: enviado > 0 ? (retornado / enviado) * 100 : 0,
    };
  }, [rotas, produtos]);

  const fmtNumero = (n: number) => n.toLocaleString("pt-BR");
  const fmtMoeda = (n: number) =>
    n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  return (
    <div className="mx-auto max-w-7xl space-y-10 pb-12">
      {/* Cabeçalho Refinado */}
      <header className="relative overflow-hidden rounded-3xl border border-[#EADFCB] bg-white shadow-sm">
        <div
          className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#2C1E16] via-[#D99B26] to-[#E53935]"
          aria-hidden
        />
        <div className="flex flex-col gap-6 p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E53935]/20 bg-[#E53935]/5 px-3.5 py-1 text-xs font-bold text-[#E53935] mb-3">
              <ShieldCheck className="h-4 w-4" />
              <span>Painel Estratégico · Diretoria &amp; Financeiro</span>
            </div>
            <h1 className="text-3xl font-serif font-bold tracking-tight text-[#2C1E16] sm:text-4xl">
              Biscoitos Rodrigo
              <span className="block sm:inline font-normal text-[#8C7A6B] text-xl sm:text-3xl sm:ml-2">
                Gestão de Logística
              </span>
            </h1>
            {hoje && (
              <p className="mt-3 flex items-center gap-2 text-sm font-medium capitalize text-[#7A6858]">
                <CalendarDays className="h-4 w-4 text-[#D99B26]" />
                {hoje}
              </p>
            )}
          </div>

          <div className="flex items-center gap-3 bg-[#FAF6F0] border border-[#EADFCB] p-4 rounded-2xl self-start sm:self-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D99B26]/10 text-[#D99B26]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#8C7A6B]">
                Perfil de acesso
              </span>
              <span className="text-sm font-bold text-[#2C1E16]">
                {usuario?.cargo || "Gestão Operacional"}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Indicadores Principais */}
      <section aria-labelledby="titulo-indicadores">
        <div className="mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2
              id="titulo-indicadores"
              className="text-xs font-bold uppercase tracking-[0.15em] text-[#2C1E16]"
            >
              Indicadores de Desempenho
            </h2>
            <p className="text-xs text-[#8C7A6B] mt-0.5">Visão consolidada da expedição e faturamento atual</p>
          </div>
          <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-[#EADFCB] text-xs font-medium text-[#7A6858] shadow-2xs">
            <Undo2 className="h-3.5 w-3.5 text-[#D99B26]" />
            <span>Taxa média de retorno:</span>
            <strong className="font-bold text-[#2C1E16]">
              {taxaRetorno.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%
            </strong>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <KpiCard
            label="Rotas ativas"
            value={fmtNumero(rotas?.length || 0)}
            hint="Programadas de segunda a sexta"
            icon={Truck}
            accent="amber"
          />
          <KpiCard
            featured
            label="Carga expedida"
            value={`${fmtNumero(totalFardosSaida)} fardos`}
            hint={`+ ${fmtNumero(totalKgSaida)} kg (Dedinho)`}
            icon={PackageCheck}
            accent="amber"
          />
          <KpiCard
            label="Faturamento líquido"
            value={fmtMoeda(faturamentoLiquido)}
            hint="Valores líquidos pós-retornos"
            icon={TrendingUp}
            accent="emerald"
          />
          <KpiCard
            label="Equipe cadastrada"
            value={fmtNumero(funcionarios?.length || 0)}
            hint="Colaboradores ativos"
            icon={Users}
            accent="red"
          />
        </div>
      </section>

      {/* Ações Rápidas */}
      <section aria-labelledby="titulo-acoes">
        <div className="mb-5">
          <h2
            id="titulo-acoes"
            className="text-xs font-bold uppercase tracking-[0.15em] text-[#2C1E16]"
          >
            Acesso Rápido aos Módulos
          </h2>
          <p className="text-xs text-[#8C7A6B] mt-0.5">Selecione uma área para gerenciar operações e relatórios</p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <ActionCard
            href="/rotas"
            step="Operação Diária"
            title="Rotas de segunda a sexta"
            description="Filtre por dia útil, confira entregas e registre ocorrências ou retornos de mercadorias."
            icon={Truck}
            accent="amber"
          />
          <ActionCard
            href="/relatorios"
            step="Análise Financeira"
            title="Relatório financeiro semanal"
            description="Acompanhe o faturamento detalhado por rota, dia da semana e fardos por gramatura."
            icon={BarChart3}
            accent="red"
          />
          <ActionCard
            href="/equipe"
            step="Gestão de Pessoas"
            title="Quadro de funcionários"
            description="Consulte a equipa cadastrada na empresa, cargos e atribuições operacionais."
            icon={Users}
            accent="stone"
          />
        </div>
      </section>
    </div>
  );
}