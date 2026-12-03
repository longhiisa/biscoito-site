"use client";

import { useEffect, useState } from "react";
import { useSistema } from "@/context/SistemaContext";
import {
  BarChart3,
  Printer,
  Package,
  DollarSign,
  Calendar,
  TrendingUp,
  CalendarDays,
  Sparkles,
  Layers,
  ArrowUpRight,
} from "lucide-react";

export default function RelatorioSemanal() {
  const { rotas, produtos } = useSistema();
  const [dataEmissao, setDataEmissao] = useState("");

  useEffect(() => {
    setDataEmissao(
      new Date().toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    );
  }, []);

  const saidaPorGramatura: Record<
    string,
    { tipoUnidade: string; saidaBruta: number; retornos: number; liquido: number }
  > = {};

  rotas.forEach((rota) => {
    rota.itens.forEach((item) => {
      const prod = produtos.find((p) => p.id === item.produtoId);
      const gram = prod?.gramatura || "Outros";
      const tipoUnidade = prod?.tipoUnidade || "fardos";

      if (!saidaPorGramatura[gram]) {
        saidaPorGramatura[gram] = { tipoUnidade, saidaBruta: 0, retornos: 0, liquido: 0 };
      }
      saidaPorGramatura[gram].saidaBruta += item.quantidade;
      saidaPorGramatura[gram].retornos += item.quantidadeRetornada;
      saidaPorGramatura[gram].liquido += item.quantidade - item.quantidadeRetornada;
    });
  });

  const faturamentoSemanalTotal = rotas.reduce((acc, rota) => {
    const valorRota = rota.itens.reduce((s, item) => {
      const prod = produtos.find((p) => p.id === item.produtoId);
      const liquido = item.quantidade - item.quantidadeRetornada;
      return s + liquido * (prod?.precoUnitario || 0);
    }, 0);
    return acc + valorRota;
  }, 0);

  const fmtMoeda = (n: number) =>
    n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12 print:space-y-4 print:pb-0">
      {/* Cabeçalho Institucional */}
      <header className="relative overflow-hidden rounded-3xl border border-[#EADFCB] bg-white shadow-xl shadow-[#2C1E16]/[0.04] print:shadow-none print:rounded-xl print:border-[#D9CDBB]">
        <div
          className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#2C1E16] via-[#D99B26] to-[#E53935] print:hidden"
          aria-hidden
        />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 p-8 sm:p-10 print:p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#D99B26]/10 text-[#B97F12] shadow-2xs print:border print:border-[#F0DDB0]">
              <BarChart3 className="w-6 h-6" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#E53935]/10 text-[#E53935] text-[11px] font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5" /> Fechamento Financeiro &amp; Operacional
              </div>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#2C1E16] tracking-tight">
                Relatório Semanal &amp; Faturamento por Rota
              </h1>
              <p className="text-sm text-[#7A6858] mt-1.5 max-w-xl leading-relaxed">
                Resumo executivo consolidado de fardos (35g a 500g), granel (Kg) e valores líquidos apurados.
              </p>
              {dataEmissao && (
                <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#8C7A6B]">
                  <CalendarDays className="w-3.5 h-3.5 text-[#D99B26]" />
                  <span>Emitido em: {dataEmissao}</span>
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#D99B26] text-[#2C1E16] text-xs font-bold uppercase tracking-wider rounded-2xl hover:bg-[#C78B1C] transition-all shadow-lg shadow-[#D99B26]/20 active:scale-[0.99] shrink-0 print:hidden"
          >
            <Printer className="w-4 h-4" />
            <span>Imprimir Relatório</span>
          </button>
        </div>
      </header>

      {/* Seção 1: Saída Consolidada por Gramatura */}
      <section className="bg-white p-6 sm:p-8 rounded-3xl shadow-xl shadow-[#2C1E16]/[0.04] border border-[#EADFCB] space-y-6 print:shadow-none print:rounded-xl">
        <div className="flex items-center gap-3 border-b border-[#F2EADE] pb-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF8E8] text-[#B97F12]">
            <Package className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-[#2C1E16]">
              1. Saída Consolidada por Gramatura &amp; Granel
            </h2>
            <p className="text-xs text-[#8C7A6B] mt-0.5">Volumes brutos e líquidos descontados os retornos da semana</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {Object.entries(saidaPorGramatura).map(([gramatura, dados]) => (
            <div
              key={gramatura}
              className="bg-[#FDFBF7] p-5 rounded-2xl border border-[#EFE6D5] relative overflow-hidden transition hover:border-[#D99B26]/50 shadow-2xs"
            >
              <span className="absolute top-0 left-0 w-full h-1.5 bg-[#D99B26]" aria-hidden />
              
              <span className="inline-block px-3 py-1 bg-[#FFF8E8] text-[#B97F12] border border-[#F0DDB0] rounded-lg text-xs font-extrabold uppercase tracking-wider">
                {gramatura === "Kg" ? "Dedinho (Kg)" : `Pacote ${gramatura}`}
              </span>

              <p className="text-3xl font-extrabold text-[#2C1E16] mt-3 tabular-nums">
                {dados.liquido} <span className="text-sm font-semibold text-[#8C7A6B]">{dados.tipoUnidade}</span>
              </p>

              <div className="text-xs text-[#7A6858] mt-3 pt-3 border-t border-[#F2EADE] space-y-1">
                <p className="flex justify-between">
                  <span>Saída bruta:</span>
                  <strong className="font-semibold text-[#2C1E16]">{dados.saidaBruta} {dados.tipoUnidade}</strong>
                </p>
                {dados.retornos > 0 && (
                  <p className="flex justify-between text-[#E53935] font-bold">
                    <span>Retornos:</span>
                    <span>-{dados.retornos} {dados.tipoUnidade}</span>
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Seção 2: Faturamento e Desempenho por Rota */}
      <section className="bg-white rounded-3xl shadow-xl shadow-[#2C1E16]/[0.04] border border-[#EADFCB] overflow-hidden print:shadow-none print:rounded-xl">
        <div className="p-6 sm:p-8 border-b border-[#F2EADE] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <DollarSign className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#2C1E16]">
                2. Faturamento e Desempenho por Rota
              </h2>
              <p className="text-xs text-[#8C7A6B] mt-0.5">Detalhamento individual de cada rota executada</p>
            </div>
          </div>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#FAF6F0] text-[#7A6858] border border-[#EADFCB]">
            {rotas.length} {rotas.length === 1 ? "rota cadastrada" : "rotas cadastradas"}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#2C1E16] text-[#FAF6F0] text-[11px] uppercase tracking-wider font-bold">
                <th className="p-4 sm:p-5">Dia Útil</th>
                <th className="p-4 sm:p-5">Rota / Região</th>
                <th className="p-4 sm:p-5">Entregador Responsável</th>
                <th className="p-4 sm:p-5 text-center">Status</th>
                <th className="p-4 sm:p-5 text-right">Valor Final (Líquido)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2EADE]">
              {rotas.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-12 text-center text-sm text-[#8C7A6B]">
                    Nenhuma rota registrada para consolidação no relatório semanal.
                  </td>
                </tr>
              ) : (
                rotas.map((rota) => {
                  const valorFinal = rota.itens.reduce((s, item) => {
                    const prod = produtos.find((p) => p.id === item.produtoId);
                    return s + (item.quantidade - item.quantidadeRetornada) * (prod?.precoUnitario || 0);
                  }, 0);

                  return (
                    <tr key={rota.id} className="hover:bg-[#FAF6F0]/70 transition">
                      <td className="p-4 sm:p-5 font-semibold text-[#2C1E16]">
                        <div className="inline-flex items-center gap-1.5 text-xs text-[#B97F12] bg-[#FFF8E8] px-2.5 py-1 rounded-md border border-[#F0DDB0]">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{rota.diaSemana}</span>
                        </div>
                      </td>
                      <td className="p-4 sm:p-5 font-bold text-[#2C1E16]">{rota.nomeRota}</td>
                      <td className="p-4 sm:p-5 text-[#5C4938] font-medium">{rota.entregador}</td>
                      <td className="p-4 sm:p-5 text-center">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#FFF8E8] text-[#B97F12] border border-[#F0DDB0]">
                          {rota.statusEntrega}
                        </span>
                      </td>
                      <td className="p-4 sm:p-5 text-right font-extrabold text-[#2C1E16] tabular-nums">
                        {fmtMoeda(valorFinal)}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
            {rotas.length > 0 && (
              <tfoot>
                <tr className="bg-[#FFF9EC] border-t-2 border-[#D99B26] font-extrabold text-[#2C1E16]">
                  <td colSpan={4} className="p-5 text-right uppercase text-xs tracking-wider text-[#7A6858]">
                    Faturamento Final Consolidado:
                  </td>
                  <td className="p-5 text-right text-xl text-[#E53935] tabular-nums">
                    {fmtMoeda(faturamentoSemanalTotal)}
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </section>
    </div>
  );
}