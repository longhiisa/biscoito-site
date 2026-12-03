"use client";

import { useEffect, useState } from "react";
import { useSistema } from "@/context/SistemaContext";
import {
  Printer,
  CheckCircle2,
  AlertCircle,
  Package,
  Scale,
  Layers,
  CalendarDays,
  Truck,
  Sparkles,
  Square,
} from "lucide-react";

export default function ConsolidacaoFardos() {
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

  const resumoPorProduto = produtos
    .map((produto) => {
      const totalQtd = rotas
        ? rotas.reduce((somaTotal, rota) => {
            const itemEncontrado = rota.itens?.find((i) => i.produtoId === produto.id);
            return somaTotal + (itemEncontrado ? itemEncontrado.quantidade : 0);
          }, 0)
        : 0;

      return {
        ...produto,
        totalQtd,
        totalPacotes: produto.tipoUnidade === "fardos" ? totalQtd * (produto.unidadesPorFardo || 0) : 0,
      };
    })
    .filter((item) => item.totalQtd > 0);

  const totalGeralFardos = resumoPorProduto
    .filter((i) => i.tipoUnidade === "fardos")
    .reduce((acc, item) => acc + item.totalQtd, 0);

  const totalGeralKg = resumoPorProduto
    .filter((i) => i.tipoUnidade === "kg")
    .reduce((acc, item) => acc + item.totalQtd, 0);

  const totalGeralPacotes = resumoPorProduto.reduce((acc, item) => acc + item.totalPacotes, 0);

  const fmtNumero = (n: number) => n.toLocaleString("pt-BR");

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12 print:space-y-5 print:pb-0">
      {/* Cabeçalho Institucional */}
      <header className="relative overflow-hidden rounded-3xl border border-[#EADFCB] bg-white shadow-xl shadow-[#2C1E16]/[0.04] print:shadow-none print:rounded-xl print:border-[#D9CDBB]">
        <div
          className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#2C1E16] via-[#D99B26] to-[#E53935] print:hidden"
          aria-hidden
        />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 p-8 sm:p-10 print:p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#D99B26]/10 text-[#B97F12] shadow-2xs print:border print:border-[#F0DDB0]">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#E53935]/10 text-[#E53935] text-[11px] font-bold uppercase tracking-wider mb-2">
                <AlertCircle className="w-3.5 h-3.5" /> Logística de Expedição
              </div>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#2C1E16] tracking-tight">
                Romaneio e Soma Total de Carga
              </h1>
              <p className="text-sm text-[#7A6858] mt-1.5 max-w-xl leading-relaxed">
                Consolidado de todas as rotas ativas para conferência física no carregamento e separação sem erros.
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
            <span>Imprimir Romaneio</span>
          </button>
        </div>
      </header>

      {/* Cards de Indicadores Rápidos da Carga */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-5 print:grid-cols-3 print:gap-3">
        <div className="bg-gradient-to-br from-[#2C1E16] to-[#3E2B20] text-white p-6 rounded-3xl shadow-lg shadow-[#2C1E16]/15 flex flex-col justify-between print:bg-[#2C1E16] print:shadow-none print:rounded-xl print:p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#F3C669]">
              Total em Fardos
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-[#F3C669] print:hidden">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4 print:mt-2">
            <p className="text-3xl font-extrabold tracking-tight tabular-nums print:text-2xl">
              {fmtNumero(totalGeralFardos)} <span className="text-base font-semibold text-[#D7C8B8]">fardos</span>
            </p>
            <p className="text-xs text-[#D7C8B8] mt-1">
              Equivalente a <strong className="text-white">{fmtNumero(totalGeralPacotes)}</strong> pacotes avulsos
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-xl shadow-[#2C1E16]/[0.04] border border-[#EADFCB] flex flex-col justify-between print:shadow-none print:rounded-xl print:p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A6858]">
              Carga a Granel
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF8E8] text-[#B97F12] print:hidden">
              <Scale className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4 print:mt-2">
            <p className="text-3xl font-extrabold text-[#2C1E16] tracking-tight tabular-nums print:text-2xl">
              {fmtNumero(totalGeralKg)} <span className="text-base font-semibold text-[#8C7A6B]">kg</span>
            </p>
            <p className="text-xs text-[#8C7A6B] mt-1">Produtos pesados por quilo</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-xl shadow-[#2C1E16]/[0.04] border border-[#EADFCB] flex flex-col justify-between print:shadow-none print:rounded-xl print:p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A6858]">
              Variedade &amp; Rotas
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-[#E53935] print:hidden">
              <Layers className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4 print:mt-2">
            <p className="text-3xl font-extrabold text-[#2C1E16] tracking-tight tabular-nums print:text-2xl">
              {resumoPorProduto.length} <span className="text-base font-semibold text-[#8C7A6B]">itens</span>
            </p>
            <p className="text-xs text-[#8C7A6B] mt-1">
              Consolidado de <strong className="text-[#2C1E16]">{rotas?.length || 0}</strong> rotas ativas
            </p>
          </div>
        </div>
      </section>

      {/* Tabela Principal do Romaneio */}
      <section className="bg-white rounded-3xl shadow-xl shadow-[#2C1E16]/[0.04] border border-[#EADFCB] overflow-hidden print:shadow-none print:rounded-xl">
        <div className="p-6 sm:p-8 border-b border-[#F2EADE] flex flex-col sm:flex-row sm:items-center justify-between gap-2 print:p-5">
          <div>
            <h2 className="text-base font-bold text-[#2C1E16] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#D99B26] print:hidden" />
              <span>Relação de Separação e Embarque</span>
            </h2>
            <p className="text-xs text-[#8C7A6B] mt-0.5">
              Confira cada item fisicamente antes de liberar o veículo para rota.
            </p>
          </div>
          <span className="hidden print:inline-block text-xs font-bold uppercase tracking-wider text-[#5C4938]">
            Conferência Física: [ &nbsp; ] OK
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#2C1E16] text-[#FAF6F0] text-[11px] uppercase tracking-wider font-bold">
                <th className="p-4 sm:p-5 w-12 text-center hidden print:table-cell">Check</th>
                <th className="p-4 sm:p-5">Produto / Biscoito</th>
                <th className="p-4 sm:p-5 text-center">Gramatura</th>
                <th className="p-4 sm:p-5 text-center">Volume em Pacotes</th>
                <th className="p-4 sm:p-5 text-right">Total a Carregar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2EADE]">
              {resumoPorProduto.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-12 text-center">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FAF6F0] text-[#8C7A6B] mb-3">
                      <Package className="w-6 h-6" />
                    </div>
                    <p className="text-sm font-bold text-[#2C1E16]">Nenhuma carga programada</p>
                    <p className="text-xs text-[#8C7A6B] mt-1">
                      Cadastre rotas com produtos para gerar automaticamente o romaneio consolidado.
                    </p>
                  </td>
                </tr>
              ) : (
                resumoPorProduto.map((item) => (
                  <tr key={item.id} className="hover:bg-[#FAF6F0]/70 transition">
                    <td className="p-4 sm:p-5 text-center hidden print:table-cell">
                      <Square className="w-4 h-4 text-[#8C7A6B] mx-auto" />
                    </td>
                    <td className="p-4 sm:p-5 font-bold text-[#2C1E16]">
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-50 text-[#E53935] print:hidden">
                          <CheckCircle2 className="w-4 h-4" />
                        </span>
                        <span>{item.nome}</span>
                      </div>
                    </td>
                    <td className="p-4 sm:p-5 text-center">
                      <span className="inline-block px-3 py-1 bg-[#FFF8E8] text-[#B97F12] font-bold rounded-lg text-xs border border-[#F0DDB0]">
                        {item.gramatura}
                      </span>
                    </td>
                    <td className="p-4 sm:p-5 text-center text-xs font-medium text-[#7A6858] tabular-nums">
                      {item.tipoUnidade === "kg" ? (
                        <span className="italic text-[#8C7A6B]">Granel (Kg)</span>
                      ) : (
                        <span>{fmtNumero(item.totalPacotes)} pacotes</span>
                      )}
                    </td>
                    <td className="p-4 sm:p-5 text-right font-extrabold text-base sm:text-lg text-[#2C1E16] tabular-nums">
                      {fmtNumero(item.totalQtd)}{" "}
                      <span className="text-xs font-bold uppercase text-[#8C7A6B]">
                        {item.tipoUnidade}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>

            {resumoPorProduto.length > 0 && (
              <tfoot>
                <tr className="bg-[#FFF9EC] font-extrabold text-[#2C1E16] border-t-2 border-[#D99B26]">
                  <td className="hidden print:table-cell" />
                  <td colSpan={3} className="p-5 text-right uppercase text-xs tracking-wider text-[#7A6858]">
                    Total Geral Carregado:
                  </td>
                  <td className="p-5 text-right text-lg sm:text-xl text-[#E53935] tabular-nums">
                    {fmtNumero(totalGeralFardos)} fardos
                    {totalGeralKg > 0 && (
                      <span className="text-[#2C1E16]"> + {fmtNumero(totalGeralKg)} kg</span>
                    )}
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>

        {/* Rodapé de Assinaturas exclusivo para folha impressa */}
        <div className="hidden print:grid grid-cols-2 gap-12 p-8 pt-12 border-t border-[#EADFCB] text-xs text-[#5C4938]">
          <div className="border-t border-[#8C7A6B] pt-2 text-center font-semibold">
            Assinatura do Conferente / Expedição
          </div>
          <div className="border-t border-[#8C7A6B] pt-2 text-center font-semibold">
            Assinatura do Motorista / Entregador
          </div>
        </div>
      </section>
    </div>
  );
}