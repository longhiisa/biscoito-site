"use client";

import { useState } from "react";
import { useSistema, type Rota } from "@/context/SistemaContext";
import {
  Truck,
  User,
  Calendar,
  CheckCircle,
  RotateCcw,
  X,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ClipboardCheck,
  TrendingDown,
  Pencil,
  Trash2,
  Loader2,
} from "lucide-react";

export default function ControleRotas() {
  const {
    rotas,
    produtos,
    carregandoDados,
    registrarFechamentoRota,
    editarRota,
    excluirRota,
  } = useSistema();

  const [rotaEditando, setRotaEditando] = useState<Rota | null>(null);
  const [statusSelecionado, setStatusSelecionado] = useState<"Entregue por Inteiro" | "Com Retorno">("Entregue por Inteiro");
  const [retornos, setRetornos] = useState<{ produtoId: string; quantidadeRetornada: number }[]>([]);
  const [observacao, setObservacao] = useState("");
  const [salvandoBaixa, setSalvandoBaixa] = useState(false);

  const [rotaDadosEditando, setRotaDadosEditando] = useState<Rota | null>(null);
  const [nomeRotaEdit, setNomeRotaEdit] = useState("");
  const [entregadorEdit, setEntregadorEdit] = useState("");
  const [diaSemanaEdit, setDiaSemanaEdit] = useState<Rota["diaSemana"]>("Segunda-feira");
  const [dataSaidaEdit, setDataSaidaEdit] = useState("");
  const [salvandoEdicao, setSalvandoEdicao] = useState(false);

  const [excluindoId, setExcluindoId] = useState<string | null>(null);
  const [erroAcao, setErroAcao] = useState<string | null>(null);
  const [diaFiltro, setDiaFiltro] = useState<string>("todos");

  const diasSemana = [
    { label: "Todos os Dias", valor: "todos" },
    { label: "Segunda-feira", valor: "Segunda-feira" },
    { label: "Terça-feira", valor: "Terça-feira" },
    { label: "Quarta-feira", valor: "Quarta-feira" },
    { label: "Quinta-feira", valor: "Quinta-feira" },
    { label: "Sexta-feira", valor: "Sexta-feira" },
  ];

  const abrirConferencia = (rota: Rota) => {
    setErroAcao(null);
    setRotaEditando(rota);
    setStatusSelecionado(rota.statusEntrega === "Com Retorno" ? "Com Retorno" : "Entregue por Inteiro");
    setRetornos(rota.itens.map((i) => ({ produtoId: i.produtoId, quantidadeRetornada: i.quantidadeRetornada })));
    setObservacao(rota.observacaoRetorno || "");
  };

  const salvarConferencia = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rotaEditando) return;

    setErroAcao(null);
    setSalvandoBaixa(true);
    try {
      await registrarFechamentoRota(rotaEditando.id, statusSelecionado, retornos, observacao);
      setRotaEditando(null);
    } catch (err) {
      setErroAcao(err instanceof Error ? err.message : "Erro ao salvar baixa da rota.");
    } finally {
      setSalvandoBaixa(false);
    }
  };

  const abrirEdicaoRota = (rota: Rota) => {
    setErroAcao(null);
    setRotaDadosEditando(rota);
    setNomeRotaEdit(rota.nomeRota);
    setEntregadorEdit(rota.entregador);
    setDiaSemanaEdit(rota.diaSemana);
    setDataSaidaEdit(rota.dataSaida);
  };

  const salvarEdicaoRota = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rotaDadosEditando) return;

    setErroAcao(null);
    setSalvandoEdicao(true);
    try {
      await editarRota(rotaDadosEditando.id, {
        nomeRota: nomeRotaEdit,
        entregador: entregadorEdit,
        diaSemana: diaSemanaEdit,
        dataSaida: dataSaidaEdit,
      });
      setRotaDadosEditando(null);
    } catch (err) {
      setErroAcao(err instanceof Error ? err.message : "Erro ao atualizar rota.");
    } finally {
      setSalvandoEdicao(false);
    }
  };

  const handleExcluirRota = async (rota: Rota) => {
    if (!window.confirm(`Deseja realmente excluir a rota "${rota.nomeRota}"?`)) return;

    setErroAcao(null);
    setExcluindoId(rota.id);
    try {
      await excluirRota(rota.id);
    } catch (err) {
      setErroAcao(err instanceof Error ? err.message : "Erro ao excluir rota.");
    } finally {
      setExcluindoId(null);
    }
  };

  const getProduto = (id: string) => produtos.find((p) => p.id === id);

  const rotasFiltradas = rotas.filter((rota) => {
    if (diaFiltro === "todos") return true;
    return rota.diaSemana === diaFiltro;
  });

  const totalRotasFiltradas = rotasFiltradas.length;
  const rotasEntregues100 = rotasFiltradas.filter((r) => r.statusEntrega === "Entregue por Inteiro").length;
  const rotasComRetorno = rotasFiltradas.filter((r) => r.statusEntrega === "Com Retorno").length;

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      {/* Cabeçalho Institucional */}
      <header className="relative overflow-hidden rounded-3xl border border-[#EADFCB] bg-white shadow-xl shadow-[#2C1E16]/[0.04]">
        <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#2C1E16] via-[#D99B26] to-[#E53935]" aria-hidden />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 p-8 sm:p-10">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#D99B26]/10 text-[#B97F12] shadow-2xs">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#E53935]/10 text-[#E53935] text-[11px] font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5" /> Controle Operacional &amp; Baixas
              </div>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#2C1E16] tracking-tight">
                Rotas de Segunda a Sexta &amp; Retornos
              </h1>
              <p className="text-sm text-[#7A6858] mt-1.5 max-w-2xl leading-relaxed">
                Filtre por dia útil, audite o status de entrega e registre eventuais devoluções de fardos ou quilos em tempo real.
              </p>
            </div>
          </div>
        </div>
      </header>

      {erroAcao && !rotaEditando && !rotaDadosEditando && (
        <div role="alert" className="flex items-center gap-2.5 rounded-2xl border border-red-200 bg-red-50 p-4 text-xs font-medium text-[#E53935]">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{erroAcao}</span>
        </div>
      )}

      {/* Cartões de Métricas Rápidas */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white p-6 rounded-3xl shadow-xl shadow-[#2C1E16]/[0.04] border border-[#EADFCB] flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A6858]">Rotas no Filtro</span>
            <p className="text-3xl font-extrabold text-[#2C1E16] mt-2 tabular-nums">{totalRotasFiltradas}</p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF8E8] text-[#B97F12]">
            <ClipboardCheck className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-xl shadow-[#2C1E16]/[0.04] border border-[#EADFCB] flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A6858]">Entregas 100%</span>
            <p className="text-3xl font-extrabold text-emerald-700 mt-2 tabular-nums">{rotasEntregues100}</p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-xl shadow-[#2C1E16]/[0.04] border border-[#EADFCB] flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A6858]">Com Devolução</span>
            <p className="text-3xl font-extrabold text-[#E53935] mt-2 tabular-nums">{rotasComRetorno}</p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-[#E53935]">
            <TrendingDown className="w-6 h-6" />
          </div>
        </div>
      </section>

      {/* Botões de Filtro por Dia da Semana */}
      <div className="flex flex-wrap gap-2">
        {diasSemana.map((d) => {
          const qtdDeRotas =
            d.valor === "todos" ? rotas.length : rotas.filter((r) => r.diaSemana === d.valor).length;

          return (
            <button
              key={d.valor}
              onClick={() => setDiaFiltro(d.valor)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shadow-2xs ${
                diaFiltro === d.valor
                  ? "bg-[#2C1E16] text-[#D99B26] shadow-md shadow-[#2C1E16]/20"
                  : "bg-white text-[#2C1E16] border border-[#EADFCB] hover:bg-[#FAF8F5]"
              }`}
            >
              <span>{d.label}</span>
              <span
                className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                  diaFiltro === d.valor ? "bg-[#D99B26]/20 text-[#F3C669]" : "bg-[#FAF6F0] text-[#7A6858]"
                }`}
              >
                {qtdDeRotas}
              </span>
            </button>
          );
        })}
      </div>

      {/* Modal de Edição de Dados da Rota */}
      {rotaDadosEditando && (
        <div className="fixed inset-0 bg-[#2C1E16]/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="bg-white max-w-lg w-full p-6 sm:p-8 rounded-3xl shadow-2xl border border-[#EADFCB] space-y-6">
            <div className="flex items-start justify-between border-b border-[#F2EADE] pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#B97F12]">
                  {rotaDadosEditando.codigo || rotaDadosEditando.id}
                </span>
                <h3 className="text-xl font-serif font-bold text-[#2C1E16] mt-1">Editar Rota</h3>
              </div>
              <button
                type="button"
                onClick={() => setRotaDadosEditando(null)}
                className="text-[#8C7A6B] hover:text-[#2C1E16] p-1.5 rounded-xl hover:bg-[#FAF6F0] transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={salvarEdicaoRota} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#5C4938] mb-1.5">
                  Nome da Rota
                </label>
                <input
                  type="text"
                  required
                  value={nomeRotaEdit}
                  onChange={(e) => setNomeRotaEdit(e.target.value)}
                  className="w-full rounded-xl border border-[#DFD3C3] bg-[#FDFBF7] px-3.5 py-2.5 text-sm outline-none focus:bg-white focus:border-[#D99B26]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#5C4938] mb-1.5">
                  Entregador
                </label>
                <input
                  type="text"
                  required
                  value={entregadorEdit}
                  onChange={(e) => setEntregadorEdit(e.target.value)}
                  className="w-full rounded-xl border border-[#DFD3C3] bg-[#FDFBF7] px-3.5 py-2.5 text-sm outline-none focus:bg-white focus:border-[#D99B26]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#5C4938] mb-1.5">
                    Dia da Semana
                  </label>
                  <select
                    value={diaSemanaEdit}
                    onChange={(e) => setDiaSemanaEdit(e.target.value as Rota["diaSemana"])}
                    className="w-full rounded-xl border border-[#DFD3C3] bg-[#FDFBF7] px-3.5 py-2.5 text-sm font-semibold outline-none focus:bg-white focus:border-[#D99B26]"
                  >
                    {diasSemana
                      .filter((d) => d.valor !== "todos")
                      .map((d) => (
                        <option key={d.valor} value={d.valor}>
                          {d.label}
                        </option>
                      ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#5C4938] mb-1.5">
                    Data de Saída
                  </label>
                  <input
                    type="date"
                    required
                    value={dataSaidaEdit}
                    onChange={(e) => setDataSaidaEdit(e.target.value)}
                    className="w-full rounded-xl border border-[#DFD3C3] bg-[#FDFBF7] px-3.5 py-2.5 text-sm outline-none focus:bg-white focus:border-[#D99B26]"
                  />
                </div>
              </div>

              {erroAcao && (
                <div role="alert" className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-[#E53935]">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{erroAcao}</span>
                </div>
              )}

              <div className="flex justify-end gap-3 pt-4 border-t border-[#F2EADE]">
                <button
                  type="button"
                  onClick={() => setRotaDadosEditando(null)}
                  className="px-4 py-3 rounded-xl border border-[#DFD3C3] text-sm font-bold text-[#7A6858] hover:bg-[#FAF8F5] transition"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={salvandoEdicao}
                  className="px-5 py-3 rounded-xl bg-[#2C1E16] text-white text-sm font-bold hover:bg-[#3E2B20] transition flex items-center gap-2 disabled:opacity-60"
                >
                  {salvandoEdicao && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>Salvar Alterações</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal de Conferência de Retornos */}
      {rotaEditando && (
        <div className="fixed inset-0 bg-[#2C1E16]/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="bg-white max-w-lg w-full p-6 sm:p-8 rounded-3xl shadow-2xl border border-[#EADFCB] space-y-6 relative">
            <div className="flex items-start justify-between border-b border-[#F2EADE] pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#B97F12]">
                  {rotaEditando.codigo || rotaEditando.id} • Entregador: {rotaEditando.entregador}
                </span>
                <h3 className="text-xl font-serif font-bold text-[#2C1E16] mt-1">{rotaEditando.nomeRota}</h3>
              </div>
              <button
                onClick={() => setRotaEditando(null)}
                className="text-[#8C7A6B] hover:text-[#2C1E16] p-1.5 rounded-xl hover:bg-[#FAF6F0] transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={salvarConferencia} className="space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#5C4938] mb-2.5">
                  Status da Entrega
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setStatusSelecionado("Entregue por Inteiro")}
                    className={`p-3.5 rounded-xl border text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition ${
                      statusSelecionado === "Entregue por Inteiro"
                        ? "bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-600/20"
                        : "bg-[#FAF8F5] text-[#2C1E16] border-[#DFD3C3]"
                    }`}
                  >
                    <CheckCircle className="w-4 h-4" /> Entregue 100%
                  </button>

                  <button
                    type="button"
                    onClick={() => setStatusSelecionado("Com Retorno")}
                    className={`p-3.5 rounded-xl border text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition ${
                      statusSelecionado === "Com Retorno"
                        ? "bg-[#E53935] text-white border-[#E53935] shadow-md shadow-[#E53935]/20"
                        : "bg-[#FAF8F5] text-[#2C1E16] border-[#DFD3C3]"
                    }`}
                  >
                    <RotateCcw className="w-4 h-4" /> Com Retorno
                  </button>
                </div>
              </div>

              {statusSelecionado === "Com Retorno" && (
                <div className="space-y-3.5 bg-red-50/70 p-4 rounded-2xl border border-red-200">
                  <p className="text-xs font-bold text-[#E53935] uppercase tracking-wider">
                    Informe a quantidade retornada de cada produto:
                  </p>
                  {rotaEditando.itens.map((item, idx) => {
                    const prod = getProduto(item.produtoId);
                    const valAtual = retornos.find((r) => r.produtoId === item.produtoId)?.quantidadeRetornada || 0;
                    const unidade = prod?.tipoUnidade === "kg" ? "kg" : "fardos";

                    return (
                      <div key={idx} className="flex justify-between items-center bg-white p-3 rounded-xl border border-red-100 shadow-2xs">
                        <div className="text-xs">
                          <p className="font-bold text-[#2C1E16]">{prod?.nome} ({prod?.gramatura})</p>
                          <p className="text-[#8C7A6B] mt-0.5">Saiu: {item.quantidade} {unidade}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-[#E53935]">Retorno:</span>
                          <input
                            type="number"
                            min={0}
                            max={item.quantidade}
                            step={prod?.tipoUnidade === "kg" ? "0.5" : "1"}
                            value={valAtual}
                            onChange={(e) => {
                              const qtd = Number(e.target.value);
                              setRetornos(
                                retornos.map((r) =>
                                  r.produtoId === item.produtoId ? { ...r, quantidadeRetornada: qtd } : r
                                )
                              );
                            }}
                            className="w-20 p-2 border border-red-300 rounded-lg text-center font-bold text-[#E53935] bg-red-50/30 outline-none focus:ring-2 focus:ring-red-400/20 tabular-nums"
                          />
                        </div>
                      </div>
                    );
                  })}

                  <div>
                    <label className="block text-xs font-bold text-[#2C1E16] mb-1.5 uppercase tracking-wider">
                      Motivo do Retorno
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: Estabelecimento fechado, mercadoria avariada..."
                      value={observacao}
                      onChange={(e) => setObservacao(e.target.value)}
                      className="w-full p-3 rounded-xl border border-red-200 bg-white text-sm outline-none focus:border-[#E53935] focus:ring-2 focus:ring-red-500/20"
                    />
                  </div>
                </div>
              )}

              {erroAcao && (
                <div role="alert" className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-[#E53935]">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{erroAcao}</span>
                </div>
              )}

              <div className="flex justify-end gap-3 pt-4 border-t border-[#F2EADE]">
                <button
                  type="button"
                  onClick={() => setRotaEditando(null)}
                  className="px-4 py-3 rounded-xl border border-[#DFD3C3] text-sm font-bold text-[#7A6858] hover:bg-[#FAF8F5] transition"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={salvandoBaixa}
                  className="px-5 py-3 rounded-xl bg-[#2C1E16] text-white text-sm font-bold hover:bg-[#3E2B20] transition shadow-md shadow-[#2C1E16]/20 flex items-center gap-2 disabled:opacity-60"
                >
                  {salvandoBaixa && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>Salvar Baixa da Rota</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Listagem de Rotas */}
      <div className="space-y-5">
        {carregandoDados ? (
          <div className="bg-white p-12 rounded-3xl text-center border border-[#EADFCB] shadow-xs flex items-center justify-center gap-2 text-sm text-[#8C7A6B]">
            <Loader2 className="w-5 h-5 animate-spin text-[#D99B26]" />
            <span>Carregando rotas do banco de dados...</span>
          </div>
        ) : rotasFiltradas.length === 0 ? (
          <div className="bg-white p-12 rounded-3xl text-center border border-[#EADFCB] shadow-xs">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FAF6F0] text-[#8C7A6B] mb-3">
              <Truck className="w-6 h-6" />
            </div>
            <p className="text-base font-bold text-[#2C1E16]">Nenhuma rota cadastrada para este dia</p>
            <p className="text-xs text-[#8C7A6B] mt-1">Selecione outro dia útil ou cadastre uma nova rota no sistema.</p>
          </div>
        ) : (
          rotasFiltradas.map((rota) => {
            const valorFinalRota = rota.itens.reduce((soma, item) => {
              const prod = getProduto(item.produtoId);
              const entregue = item.quantidade - item.quantidadeRetornada;
              return soma + entregue * (prod?.precoUnitario || 0);
            }, 0);

            return (
              <div key={rota.id} className="bg-white p-6 sm:p-8 rounded-3xl shadow-xl shadow-[#2C1E16]/[0.03] border border-[#EADFCB] transition hover:shadow-md">
                <div className="flex flex-col md:flex-row justify-between md:items-center border-b border-[#F2EADE] pb-5 mb-5 gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold mb-2">
                      <span className="text-[#B97F12] font-extrabold">{rota.codigo || rota.id}</span>
                      <span className="flex items-center gap-1 text-[#B97F12] bg-[#FFF8E8] px-3 py-1 rounded-md border border-[#F0DDB0]">
                        <Calendar className="w-3.5 h-3.5" /> {rota.diaSemana}
                      </span>
                      <span className="flex items-center gap-1 text-[#2C1E16] bg-[#FAF6F0] px-3 py-1 rounded-md border border-[#EADFCB]">
                        <User className="w-3.5 h-3.5 text-[#E53935]" /> Entregador: {rota.entregador}
                      </span>
                    </div>
                    <h3 className="text-xl font-serif font-bold text-[#2C1E16]">{rota.nomeRota}</h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto">
                    <span
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 ${
                        rota.statusEntrega === "Entregue por Inteiro"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : rota.statusEntrega === "Com Retorno"
                          ? "bg-red-50 text-[#E53935] border border-red-200"
                          : "bg-[#FFF8E8] text-[#B97F12] border border-[#F0DDB0]"
                      }`}
                    >
                      {rota.statusEntrega}
                    </span>

                    <button
                      onClick={() => abrirConferencia(rota)}
                      className="px-4.5 py-2.5 bg-[#2C1E16] text-[#FAF6F0] text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-[#3E2B20] transition shadow-md shadow-[#2C1E16]/15"
                    >
                      Conferir Retornos
                    </button>

                    <button
                      type="button"
                      onClick={() => abrirEdicaoRota(rota)}
                      aria-label={`Editar rota ${rota.nomeRota}`}
                      className="p-2.5 rounded-xl border border-[#EADFCB] text-[#7A6858] hover:text-[#2C1E16] hover:bg-[#FFF8E8] transition"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      disabled={excluindoId === rota.id}
                      onClick={() => handleExcluirRota(rota)}
                      aria-label={`Excluir rota ${rota.nomeRota}`}
                      className="p-2.5 rounded-xl border border-[#EADFCB] text-[#E53935] hover:bg-red-50 transition disabled:opacity-50"
                    >
                      {excluindoId === rota.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-2.5 text-sm">
                  {rota.itens.map((item, idx) => {
                    const prod = getProduto(item.produtoId);
                    const liquido = item.quantidade - item.quantidadeRetornada;
                    const unidade = prod?.tipoUnidade === "kg" ? "kg" : "fardos";

                    return (
                      <div key={idx} className="flex flex-col sm:flex-row justify-between sm:items-center py-2.5 border-b border-dashed border-[#F2EADE] gap-1 sm:gap-0">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-[#2C1E16]">{prod?.nome}</span>
                          <span className="text-xs font-bold px-2 py-0.5 bg-[#FFF8E8] text-[#B97F12] rounded-md border border-[#F0DDB0]">
                            {prod?.gramatura}
                          </span>
                        </div>
                        <div className="text-left sm:text-right flex items-center gap-3">
                          <span className="text-xs text-[#8C7A6B]">Saiu: {item.quantidade} {unidade}</span>
                          {item.quantidadeRetornada > 0 && (
                            <span className="text-xs font-bold text-[#E53935]">Retorno: -{item.quantidadeRetornada} {unidade}</span>
                          )}
                          <span className="font-bold text-[#2C1E16]">Entregue: {liquido} {unidade}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {rota.observacaoRetorno && rota.statusEntrega === "Com Retorno" && (
                  <div className="mt-4 text-xs bg-red-50 text-[#E53935] p-3.5 rounded-2xl border border-red-200 font-medium flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <div>
                      <strong className="font-bold">Motivo do Retorno:</strong> {rota.observacaoRetorno}
                    </div>
                  </div>
                )}

                <div className="mt-5 pt-4 border-t border-[#EADFCB] flex justify-between items-center">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#7A6858]">
                    Valor Final da Rota (Líquido):
                  </span>
                  <span className="text-xl font-extrabold text-[#B97F12] tabular-nums">
                    {valorFinalRota.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
