"use client";

import { useState } from "react";
import { 
  Calculator, 
  Percent, 
  Plus, 
  Receipt, 
  Trash2, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle,
  TrendingUp,
  FileSpreadsheet
} from "lucide-react";

interface Boleto {
  id: number;
  identificacao: string;
  valor: string;
  percentual: string;
}

interface BoletoCalculado extends Boleto {
  valorBase: number;
  acrescimo: number;
  valorFinal: number;
}

const moedaBRL = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export default function CalculoBoletos() {
  const [boletos, setBoletos] = useState<Boleto[]>([
    { id: 1, identificacao: "", valor: "", percentual: "" },
  ]);
  const [proximoId, setProximoId] = useState(2);

  const boletosCalculados: BoletoCalculado[] = boletos.flatMap((boleto) => {
    if (!boleto.valor || !boleto.percentual) return [];

    const valorBase = Number(boleto.valor);
    const percentual = Number(boleto.percentual);
    if (!Number.isFinite(valorBase) || !Number.isFinite(percentual) || valorBase < 0 || percentual < 0) {
      return [];
    }

    const acrescimo = Math.round((valorBase * percentual + Number.EPSILON)) / 100;
    return [{
      ...boleto,
      valorBase,
      acrescimo,
      valorFinal: Math.round((valorBase + acrescimo + Number.EPSILON) * 100) / 100,
    }];
  });

  const totalOriginal = boletosCalculados.reduce((total, boleto) => total + boleto.valorBase, 0);
  const totalAcrescimos = boletosCalculados.reduce((total, boleto) => total + boleto.acrescimo, 0);
  const totalFinal = boletosCalculados.reduce((total, boleto) => total + boleto.valorFinal, 0);

  const atualizarBoleto = (id: number, campo: keyof Omit<Boleto, "id">, valor: string) => {
    setBoletos((atuais) =>
      atuais.map((boleto) => boleto.id === id ? { ...boleto, [campo]: valor } : boleto)
    );
  };

  const adicionarBoleto = () => {
    setBoletos((atuais) => [
      ...atuais,
      { id: proximoId, identificacao: "", valor: "", percentual: "" },
    ]);
    setProximoId((id) => id + 1);
  };

  const removerBoleto = (id: number) => {
    setBoletos((atuais) => atuais.length > 1 ? atuais.filter((boleto) => boleto.id !== id) : atuais);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      {/* Cabeçalho Institucional */}
      <header className="relative overflow-hidden rounded-3xl border border-[#EADFCB] bg-white shadow-xl shadow-[#2C1E16]/[0.04]">
        <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#2C1E16] via-[#D99B26] to-[#E53935]" aria-hidden />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 p-8 sm:p-10">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#D99B26]/10 text-[#B97F12] shadow-2xs">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#E53935]/10 text-[#E53935] text-[11px] font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5" /> Apoio Financeiro &amp; Faturamento
              </div>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#2C1E16] tracking-tight">
                Cálculo de Acréscimos em Boletos
              </h1>
              <p className="text-sm text-[#7A6858] mt-1.5 max-w-2xl leading-relaxed">
                Informe o valor de face e o percentual de acréscimo individual para cada documento para apurar os encargos e o total atualizado da cobrança.
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Secção do Formulário / Lista */}
      <section className="bg-white p-6 sm:p-8 rounded-3xl shadow-xl shadow-[#2C1E16]/[0.04] border border-[#EADFCB] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#F2EADE] pb-5">
          <div>
            <h2 className="text-base font-bold text-[#2C1E16] flex items-center gap-2">
              <FileSpreadsheet className="w-4 h-4 text-[#D99B26]" />
              <span>Demonstrativo de Boletos</span>
            </h2>
            <p className="text-xs text-[#8C7A6B] mt-0.5">O percentual de juros/acréscimo é aplicado individualmente por item.</p>
          </div>
          <button
            type="button"
            onClick={adicionarBoleto}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#2C1E16] text-[#FAF6F0] text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-[#3E2B20] transition-all shadow-md shadow-[#2C1E16]/15 active:scale-[0.99]"
          >
            <Plus className="w-4 h-4 text-[#D99B26]" /> Adicionar novo boleto
          </button>
        </div>

        <div className="space-y-4">
          {boletos.map((boleto, index) => {
            const calculado = boletosCalculados.find((item) => item.id === boleto.id);
            const temValorInvalido =
              (boleto.valor !== "" && Number(boleto.valor) < 0) ||
              (boleto.percentual !== "" && Number(boleto.percentual) < 0);

            return (
              <article 
                key={boleto.id} 
                className="grid grid-cols-1 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.3fr)_auto] gap-4 items-center bg-[#FDFBF7] p-5 rounded-2xl border border-[#EFE6D5] transition-all hover:border-[#D99B26]/50 shadow-2xs"
              >
                <div>
                  <label htmlFor={`identificacao-${boleto.id}`} className="block text-xs font-bold uppercase tracking-wider text-[#5C4938] mb-2">
                    Item {index + 1} · Identificação
                  </label>
                  <input
                    id={`identificacao-${boleto.id}`}
                    type="text"
                    placeholder="Ex: Cliente / Nº Doc"
                    value={boleto.identificacao}
                    onChange={(event) => atualizarBoleto(boleto.id, "identificacao", event.target.value)}
                    className="w-full rounded-xl border border-[#DFD3C3] bg-white px-3.5 py-2.5 text-sm text-[#2C1E16] placeholder:text-[#A89888] outline-none transition focus:border-[#D99B26] focus:ring-2 focus:ring-[#D99B26]/20"
                  />
                </div>

                <div>
                  <label htmlFor={`valor-${boleto.id}`} className="block text-xs font-bold uppercase tracking-wider text-[#5C4938] mb-2">
                    Valor base (R$)
                  </label>
                  <input
                    id={`valor-${boleto.id}`}
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="0,00"
                    value={boleto.valor}
                    onChange={(event) => atualizarBoleto(boleto.id, "valor", event.target.value)}
                    className="w-full rounded-xl border border-[#DFD3C3] bg-white px-3.5 py-2.5 text-sm font-medium text-[#2C1E16] placeholder:text-[#A89888] outline-none transition focus:border-[#D99B26] focus:ring-2 focus:ring-[#D99B26]/20 tabular-nums"
                  />
                </div>

                <div>
                  <label htmlFor={`percentual-${boleto.id}`} className="block text-xs font-bold uppercase tracking-wider text-[#5C4938] mb-2">
                    Acréscimo (%)
                  </label>
                  <div className="relative">
                    <input
                      id={`percentual-${boleto.id}`}
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="0"
                      value={boleto.percentual}
                      onChange={(event) => atualizarBoleto(boleto.id, "percentual", event.target.value)}
                      className="w-full rounded-xl border border-[#DFD3C3] bg-white pl-3.5 pr-9 py-2.5 text-sm font-medium text-[#2C1E16] placeholder:text-[#A89888] outline-none transition focus:border-[#D99B26] focus:ring-2 focus:ring-[#D99B26]/20 tabular-nums"
                    />
                    <Percent className="w-4 h-4 text-[#9E8B7A] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                <div className="rounded-xl bg-white border border-[#EFE6D5] px-3.5 py-2 flex flex-col justify-center min-h-[58px] shadow-2xs">
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#8C7A6B]">
                    <span>Cálculo do Item</span>
                    {calculado && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                  </div>
                  {calculado ? (
                    <div className="flex items-baseline justify-between mt-0.5">
                      <span className="text-xs text-[#E53935] font-semibold tabular-nums">
                        + {moedaBRL.format(calculado.acrescimo)}
                      </span>
                      <span className="text-sm font-extrabold text-[#2C1E16] tabular-nums">
                        {moedaBRL.format(calculado.valorFinal)}
                      </span>
                    </div>
                  ) : (
                    <div className={`flex items-center gap-1.5 text-xs mt-0.5 ${temValorInvalido ? "text-[#E53935]" : "text-[#A89888]"}`}>
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{temValorInvalido ? "Valor inválido" : "Aguardando dados"}</span>
                    </div>
                  )}
                </div>

                <div className="flex justify-end md:justify-center">
                  <button
                    type="button"
                    onClick={() => removerBoleto(boleto.id)}
                    disabled={boletos.length === 1}
                    aria-label={`Remover boleto ${index + 1}`}
                    className="p-3 rounded-xl text-[#E53935] hover:bg-red-50 disabled:opacity-30 disabled:cursor-not-allowed transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Cartões de Resumo e Totais */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-5" aria-live="polite">
        <div className="bg-white p-6 rounded-3xl shadow-xl shadow-[#2C1E16]/[0.04] border border-[#EADFCB] flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#7A6858]">Boletos Válidos</span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF8E8] text-[#B97F12]">
              <Receipt className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-3xl font-extrabold text-[#2C1E16] tracking-tight tabular-nums">{boletosCalculados.length}</p>
            <p className="text-xs text-[#8C7A6B] mt-1">De um total de {boletos.length} digitados</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-xl shadow-[#2C1E16]/[0.04] border border-[#EADFCB] flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#7A6858]">Total de Acréscimos</span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-[#E53935]">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-3xl font-extrabold text-[#E53935] tracking-tight tabular-nums">{moedaBRL.format(totalAcrescimos)}</p>
            <p className="text-xs text-[#8C7A6B] mt-1">Soma geral de juros/taxas</p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#2C1E16] to-[#3E2B20] text-white p-6 rounded-3xl shadow-xl shadow-[#2C1E16]/20 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full bg-[#D99B26]/10 blur-2xl pointer-events-none" />
          <div className="flex items-center justify-between relative z-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F3C669]">Total Geral Atualizado</span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-[#F3C669]">
              <Calculator className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4 relative z-10">
            <p className="text-3xl font-extrabold tracking-tight tabular-nums text-white">{moedaBRL.format(totalFinal)}</p>
            <p className="text-xs text-[#D7C8B8] mt-1">Valor face original: <span className="text-white font-medium">{moedaBRL.format(totalOriginal)}</span></p>
          </div>
        </div>
      </section>
    </div>
  );
}