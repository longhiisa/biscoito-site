"use client";

import { useEffect, useState } from "react";
import { useSistema, type Rota } from "@/context/SistemaContext";
import { useRouter } from "next/navigation";
import {
  Plus,
  Trash2,
  CheckCircle2,
  Truck,
  Calendar,
  User,
  Clock,
  Package,
  ArrowLeft,
  AlertCircle,
  Loader2,
} from "lucide-react";
import Link from "next/link";

export default function NovaRota() {
  const { produtos, carregandoDados, adicionarRota } = useSistema();
  const router = useRouter();

  const [nomeRota, setNomeRota] = useState("");
  const [entregador, setEntregador] = useState("");
  const [diaSemana, setDiaSemana] = useState<Rota["diaSemana"]>("Segunda-feira");
  const [dataSaida, setDataSaida] = useState("");
  const [itens, setItens] = useState<{ produtoId: string; quantidade: number }[]>([
    { produtoId: "", quantidade: 1 },
  ]);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setDataSaida(new Date().toISOString().split("T")[0]);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const itensComPadrao = itens.map((item) => ({
    ...item,
    produtoId: item.produtoId || produtos[0]?.id || "",
  }));

  const diasUteis: Rota["diaSemana"][] = [
    "Segunda-feira",
    "Terça-feira",
    "Quarta-feira",
    "Quinta-feira",
    "Sexta-feira",
  ];

  const adicionarLinha = () => {
    if (produtos.length === 0) return;
    setItens([...itens, { produtoId: produtos[0].id, quantidade: 1 }]);
  };

  const removerLinha = (index: number) => {
    setItens(itens.filter((_, i) => i !== index));
  };

  const atualizarItem = (index: number, campo: "produtoId" | "quantidade", valor: string | number) => {
    const novos = [...itens];
    novos[index] = { ...novos[index], [campo]: valor };
    setItens(novos);
  };

  const valorTotalPrevisto = itensComPadrao.reduce((soma, item) => {
    const prod = produtos.find((p) => p.id === item.produtoId);
    return soma + item.quantidade * (prod?.precoUnitario || 0);
  }, 0);

  const salvar = async (e: React.FormEvent) => {
    e.preventDefault();
    setErro(null);

    if (!nomeRota.trim() || !entregador.trim()) {
      setErro("Preencha o nome da rota e o entregador.");
      return;
    }

    if (itensComPadrao.length === 0 || itensComPadrao.some((i) => !i.produtoId || i.quantidade <= 0)) {
      setErro("Adicione ao menos um produto com quantidade válida.");
      return;
    }

    setSalvando(true);
    try {
      await adicionarRota(nomeRota, entregador, diaSemana, dataSaida, itensComPadrao);
      router.push("/rotas");
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Não foi possível cadastrar a rota.");
      setSalvando(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Botão de Retorno */}
      <div>
        <Link
          href="/rotas"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7A6858] hover:text-[#2C1E16] transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar para listagem de rotas</span>
        </Link>
      </div>

      {/* Card Principal do Formulário */}
      <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-xl shadow-[#2C1E16]/[0.04] border border-[#EADFCB]">
        {/* Cabeçalho */}
        <div className="border-b border-[#F2EADE] pb-6 mb-8">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#E53935]/10 text-[#E53935] text-[11px] font-bold uppercase tracking-wider mb-3">
            <Truck className="w-3.5 h-3.5" />
            Logística Diária
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#2C1E16] tracking-tight">
            Lançar Nova Rota de Entrega
          </h1>
          <p className="text-sm text-[#7A6858] mt-1.5">
            Defina o dia útil da semana, o entregador responsável, adicione os produtos e calcule a carga prevista.
          </p>
        </div>

        <form onSubmit={salvar} className="space-y-8">
          {/* Seção 1: Informações Gerais */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label
                htmlFor="nome-rota"
                className="block text-xs font-bold uppercase tracking-wider text-[#5C4938] mb-2"
              >
                Nome da Rota / Região / Cliente
              </label>
              <div className="relative">
                <Truck className="w-4 h-4 text-[#9E8B7A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="nome-rota"
                  type="text"
                  required
                  placeholder="Ex: Rota Supermercados Centro"
                  value={nomeRota}
                  onChange={(e) => setNomeRota(e.target.value)}
                  className="w-full rounded-xl border border-[#DFD3C3] bg-[#FDFBF7] pl-10 pr-4 py-3 text-sm text-[#2C1E16] placeholder:text-[#A89888] outline-none transition focus:bg-white focus:border-[#D99B26] focus:ring-4 focus:ring-[#D99B26]/15"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="dia-semana"
                className="block text-xs font-bold uppercase tracking-wider text-[#5C4938] mb-2"
              >
                Dia Útil da Semana
              </label>
              <div className="relative">
                <Clock className="w-4 h-4 text-[#9E8B7A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  id="dia-semana"
                  value={diaSemana}
                  onChange={(e) => setDiaSemana(e.target.value as Rota["diaSemana"])}
                  className="w-full rounded-xl border border-[#DFD3C3] bg-[#FDFBF7] pl-10 pr-4 py-3 text-sm font-semibold text-[#2C1E16] outline-none transition focus:bg-white focus:border-[#D99B26] focus:ring-4 focus:ring-[#D99B26]/15 cursor-pointer"
                >
                  {diasUteis.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="data-saida"
                className="block text-xs font-bold uppercase tracking-wider text-[#5C4938] mb-2"
              >
                Data Específica de Saída
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-[#9E8B7A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="data-saida"
                  type="date"
                  required
                  value={dataSaida}
                  onChange={(e) => setDataSaida(e.target.value)}
                  className="w-full rounded-xl border border-[#DFD3C3] bg-[#FDFBF7] pl-10 pr-4 py-3 text-sm font-medium text-[#2C1E16] outline-none transition focus:bg-white focus:border-[#D99B26] focus:ring-4 focus:ring-[#D99B26]/15"
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <label
                htmlFor="entregador"
                className="block text-xs font-bold uppercase tracking-wider text-[#5C4938] mb-2"
              >
                Entregador Responsável
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#9E8B7A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="entregador"
                  type="text"
                  required
                  placeholder="Ex: Carlos Silva"
                  value={entregador}
                  onChange={(e) => setEntregador(e.target.value)}
                  className="w-full rounded-xl border border-[#DFD3C3] bg-[#FDFBF7] pl-10 pr-4 py-3 text-sm text-[#2C1E16] placeholder:text-[#A89888] outline-none transition focus:bg-white focus:border-[#D99B26] focus:ring-4 focus:ring-[#D99B26]/15"
                />
              </div>
            </div>
          </div>

          {/* Seção 2: Itens / Carga */}
          <div className="space-y-4 pt-4 border-t border-[#F2EADE]">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#5C4938]">
                  Composição da Carga (Biscoitos)
                </h3>
                <p className="text-xs text-[#8C7A6B] mt-0.5">Selecione os produtos e quantidades embarcadas</p>
              </div>
              <button
                type="button"
                disabled={produtos.length === 0}
                onClick={adicionarLinha}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B97F12] hover:text-[#9A6A0C] bg-[#FFF8E8] border border-[#F0DDB0] px-3.5 py-2 rounded-xl transition shadow-2xs disabled:opacity-50"
              >
                <Plus className="w-4 h-4" />
                <span>Adicionar Produto</span>
              </button>
            </div>

            {carregandoDados ? (
              <div className="p-6 text-center text-sm text-[#8C7A6B] flex items-center justify-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-[#D99B26]" />
                <span>Carregando catálogo de produtos...</span>
              </div>
            ) : (
              <div className="space-y-3">
                {itensComPadrao.map((item, idx) => {
                  const prodSelecionado = produtos.find((p) => p.id === item.produtoId);
                  const labelUnidade = prodSelecionado?.tipoUnidade === "kg" ? "kg" : "fardos";

                  return (
                    <div
                      key={idx}
                      className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center bg-[#FDFBF7] p-4 rounded-2xl border border-[#EFE6D5] transition-all hover:border-[#D99B26]/50 shadow-2xs"
                    >
                      <div className="flex-1">
                        <select
                          aria-label="Produto da Carga"
                          value={item.produtoId}
                          onChange={(e) => atualizarItem(idx, "produtoId", e.target.value)}
                          className="w-full p-3 rounded-xl border border-[#DFD3C3] bg-white text-sm font-medium text-[#2C1E16] outline-none focus:border-[#D99B26] focus:ring-2 focus:ring-[#D99B26]/20"
                        >
                          {produtos.map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.nome} ({p.gramatura}) — {p.precoUnitario.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}/{p.tipoUnidade === "kg" ? "kg" : "fardo"}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min={1}
                          step={prodSelecionado?.tipoUnidade === "kg" ? "0.5" : "1"}
                          value={item.quantidade}
                          onChange={(e) => atualizarItem(idx, "quantidade", Number(e.target.value))}
                          className="w-28 p-3 rounded-xl border border-[#DFD3C3] text-center font-bold bg-white text-sm outline-none focus:border-[#D99B26] focus:ring-2 focus:ring-[#D99B26]/20"
                          placeholder="Qtd"
                        />
                        <span className="w-16 text-xs font-bold uppercase text-[#7A6858]">
                          {labelUnidade}
                        </span>

                        {itens.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removerLinha(idx)}
                            aria-label="Remover produto da rota"
                            className="text-[#E53935] hover:bg-red-50 p-3 rounded-xl transition"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Resumo Financeiro da Carga */}
          <div className="bg-[#FFF9EC] p-5 rounded-2xl border border-[#F3DFB9] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D99B26]/20 text-[#B97F12]">
                <Package className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#9A6A0C] block">
                  Valor Total Previsto
                </span>
                <span className="text-xs text-[#8C7A6B]">Soma estimada de todos os itens da rota</span>
              </div>
            </div>
            <span className="text-2xl font-extrabold text-[#B97F12] tabular-nums">
              {valorTotalPrevisto.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
            </span>
          </div>

          {erro && (
            <div role="alert" className="flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs font-medium text-[#E53935]">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{erro}</span>
            </div>
          )}

          {/* Botão de Submissão */}
          <button
            type="submit"
            disabled={salvando || carregandoDados}
            className="w-full py-4 bg-[#2C1E16] text-[#FAF6F0] font-bold rounded-2xl hover:bg-[#3E2B20] transition-all duration-300 flex items-center justify-center gap-2.5 shadow-lg shadow-[#2C1E16]/20 active:scale-[0.99] disabled:opacity-60"
          >
            {salvando ? (
              <Loader2 className="w-5 h-5 animate-spin text-[#D99B26]" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-[#D99B26]" />
            )}
            <span>{salvando ? "Salvando Rota..." : "Cadastrar Rota de Entrega"}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
