"use client";

import { useState } from "react";
import { useSistema, type Produto } from "@/context/SistemaContext";
import {
  Package,
  Plus,
  Sparkles,
  Tag,
  CheckCircle2,
  Layers,
  Pencil,
  Trash2,
  AlertCircle,
  Loader2,
  X,
} from "lucide-react";

export default function Cadastros() {
  const { produtos, carregandoDados, adicionarProduto, editarProduto, excluirProduto } = useSistema();
  const [nome, setNome] = useState("");
  const [gramatura, setGramatura] = useState("100g");
  const [tipoUnidade, setTipoUnidade] = useState<"fardos" | "kg">("fardos");
  const [unidades, setUnidades] = useState(20);
  const [precoUnitario, setPrecoUnitario] = useState(68.0);

  const [editandoId, setEditandoId] = useState<string | null>(null);
  const [salvando, setSalvando] = useState(false);
  const [excluindoId, setExcluindoId] = useState<string | null>(null);
  const [sucesso, setSucesso] = useState<string | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  const limparFormulario = () => {
    setEditandoId(null);
    setNome("");
    setGramatura("100g");
    setTipoUnidade("fardos");
    setUnidades(20);
    setPrecoUnitario(68.0);
  };

  const iniciarEdicao = (produto: Produto) => {
    setErro(null);
    setSucesso(null);
    setEditandoId(produto.id);
    setNome(produto.nome);
    setTipoUnidade(produto.tipoUnidade);
    setGramatura(produto.gramatura);
    setUnidades(produto.unidadesPorFardo || 1);
    setPrecoUnitario(produto.precoUnitario);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome.trim()) return;

    setErro(null);
    setSucesso(null);
    setSalvando(true);

    const gramaturaFinal = tipoUnidade === "kg" ? "Kg" : gramatura.trim() || "100g";
    const unidadesFinal = tipoUnidade === "kg" ? 1 : Math.max(1, Number(unidades) || 1);

    try {
      if (editandoId) {
        await editarProduto(editandoId, {
          nome,
          gramatura: gramaturaFinal,
          tipoUnidade,
          unidadesPorFardo: unidadesFinal,
          precoUnitario,
        });
        setSucesso("Produto atualizado com sucesso!");
      } else {
        await adicionarProduto(nome, gramaturaFinal, tipoUnidade, unidadesFinal, precoUnitario);
        setSucesso("Produto cadastrado com sucesso e adicionado ao catálogo!");
      }
      limparFormulario();
      setTimeout(() => setSucesso(null), 3500);
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Erro ao salvar produto.");
    } finally {
      setSalvando(false);
    }
  };

  const handleExcluir = async (produto: Produto) => {
    if (!window.confirm(`Deseja realmente excluir o produto "${produto.nome}"?`)) return;

    setErro(null);
    setSucesso(null);
    setExcluindoId(produto.id);
    try {
      await excluirProduto(produto.id);
      if (editandoId === produto.id) limparFormulario();
      setSucesso("Produto excluído com sucesso!");
      setTimeout(() => setSucesso(null), 3500);
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Erro ao excluir produto.");
    } finally {
      setExcluindoId(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      {/* Cabeçalho Institucional */}
      <header className="relative overflow-hidden rounded-3xl border border-[#EADFCB] bg-white shadow-xl shadow-[#2C1E16]/[0.04]">
        <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#2C1E16] via-[#D99B26] to-[#E53935]" aria-hidden />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 p-8 sm:p-10">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#D99B26]/10 text-[#B97F12] shadow-2xs">
              <Package className="w-6 h-6" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#E53935]/10 text-[#E53935] text-[11px] font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5" /> Catálogo Oficial &amp; Produtos
              </div>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#2C1E16] tracking-tight">
                Gestão de Biscoitos Rodrigo
              </h1>
              <p className="text-sm text-[#7A6858] mt-1.5 max-w-2xl leading-relaxed">
                Cadastre, edite e gerencie sabores, gramaturas, tipos de embalagem (fardos ou quilos) e preços unitários oficiais da linha de produção.
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Formulário de Cadastro / Edição */}
      <section className="bg-white p-6 sm:p-8 rounded-3xl shadow-xl shadow-[#2C1E16]/[0.04] border border-[#EADFCB] space-y-6">
        <div className="border-b border-[#F2EADE] pb-5 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-[#2C1E16] flex items-center gap-2">
              <Tag className="w-4 h-4 text-[#D99B26]" />
              <span>{editandoId ? "Editar Produto" : "Cadastrar Novo Produto"}</span>
            </h2>
            <p className="text-xs text-[#8C7A6B] mt-0.5">
              {editandoId
                ? "Atualize os campos abaixo e salve as alterações no catálogo."
                : "Preencha os campos abaixo para disponibilizar o item nas rotas e romaneios."}
            </p>
          </div>
          {editandoId && (
            <button
              type="button"
              onClick={limparFormulario}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#DFD3C3] text-xs font-bold text-[#7A6858] hover:bg-[#FAF6F0] transition"
            >
              <X className="w-3.5 h-3.5" />
              <span>Cancelar edição</span>
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-3">
            <label htmlFor="nome-produto" className="block text-xs font-bold uppercase tracking-wider text-[#5C4938] mb-2">
              Nome do Biscoito
            </label>
            <input
              id="nome-produto"
              type="text"
              required
              placeholder="Ex: Rodriguitos Bacon"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="w-full rounded-xl border border-[#DFD3C3] bg-[#FDFBF7] px-3.5 py-3 text-sm text-[#2C1E16] placeholder:text-[#A89888] outline-none transition focus:bg-white focus:border-[#D99B26] focus:ring-4 focus:ring-[#D99B26]/15"
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="tipo-venda" className="block text-xs font-bold uppercase tracking-wider text-[#5C4938] mb-2">
              Venda por
            </label>
            <select
              id="tipo-venda"
              value={tipoUnidade}
              onChange={(e) => setTipoUnidade(e.target.value as "fardos" | "kg")}
              className="w-full rounded-xl border border-[#DFD3C3] bg-[#FDFBF7] px-3.5 py-3 text-sm font-semibold text-[#2C1E16] outline-none transition focus:bg-white focus:border-[#D99B26] focus:ring-4 focus:ring-[#D99B26]/15 cursor-pointer"
            >
              <option value="fardos">Fardos</option>
              <option value="kg">Quilo (Kg)</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="gramatura-produto" className="block text-xs font-bold uppercase tracking-wider text-[#5C4938] mb-2">
              Gramatura
            </label>
            <input
              id="gramatura-produto"
              type="text"
              disabled={tipoUnidade === "kg"}
              value={tipoUnidade === "kg" ? "Kg" : gramatura}
              onChange={(e) => setGramatura(e.target.value)}
              className="w-full rounded-xl border border-[#DFD3C3] bg-[#FDFBF7] px-3.5 py-3 text-sm font-bold text-center text-[#2C1E16] disabled:opacity-60 disabled:cursor-not-allowed outline-none transition focus:bg-white focus:border-[#D99B26]"
            />
          </div>

          <div className="md:col-span-1">
            <label htmlFor="unidades-fardo" className="block text-xs font-bold uppercase tracking-wider text-[#5C4938] mb-2">
              Pcts/Fardo
            </label>
            <input
              id="unidades-fardo"
              type="number"
              min="1"
              disabled={tipoUnidade === "kg"}
              value={tipoUnidade === "kg" ? 1 : unidades}
              onChange={(e) => setUnidades(Number(e.target.value))}
              className="w-full rounded-xl border border-[#DFD3C3] bg-[#FDFBF7] px-2.5 py-3 text-sm font-bold text-center text-[#2C1E16] disabled:opacity-60 disabled:cursor-not-allowed outline-none transition focus:bg-white focus:border-[#D99B26] tabular-nums"
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="preco-unitario" className="block text-xs font-bold uppercase tracking-wider text-[#5C4938] mb-2">
              Valor (R$)
            </label>
            <input
              id="preco-unitario"
              type="number"
              step="0.01"
              required
              min="0"
              value={precoUnitario}
              onChange={(e) => setPrecoUnitario(Number(e.target.value))}
              className="w-full rounded-xl border border-[#DFD3C3] bg-[#FDFBF7] px-3.5 py-3 text-sm font-bold text-center text-[#2C1E16] outline-none transition focus:bg-white focus:border-[#D99B26] focus:ring-4 focus:ring-[#D99B26]/15 tabular-nums"
            />
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={salvando}
              className="w-full py-3.5 bg-[#2C1E16] text-[#FAF6F0] font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-[#3E2B20] transition-all duration-300 flex items-center justify-center gap-2 shadow-md shadow-[#2C1E16]/15 active:scale-[0.99] disabled:opacity-60"
            >
              {salvando ? <Loader2 className="w-4 h-4 animate-spin text-[#D99B26]" /> : <Plus className="w-4 h-4 text-[#D99B26]" />}
              <span>{editandoId ? "Atualizar" : "Salvar"}</span>
            </button>
          </div>
        </form>

        {erro && (
          <div role="alert" className="flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs font-medium text-[#E53935]">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{erro}</span>
          </div>
        )}

        {sucesso && (
          <div role="status" className="flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs font-medium text-emerald-800 animate-in fade-in duration-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{sucesso}</span>
          </div>
        )}
      </section>

      {/* Tabela de Produtos Cadastrados */}
      <section className="bg-white rounded-3xl shadow-xl shadow-[#2C1E16]/[0.04] border border-[#EADFCB] overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-[#F2EADE] flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-[#2C1E16] flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#D99B26]" />
              <span>Produtos Ativos na Base</span>
            </h2>
            <p className="text-xs text-[#8C7A6B] mt-0.5">Listagem atualizada de itens e preços vigentes</p>
          </div>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#FFF8E8] text-[#B97F12] border border-[#F0DDB0]">
            {produtos.length} {produtos.length === 1 ? "produto cadastrado" : "produtos cadastrados"}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#FAF6F0] text-[11px] uppercase tracking-wider text-[#7A6858] font-bold border-b border-[#EADFCB]">
              <tr>
                <th className="p-5">Produto</th>
                <th className="p-5 text-center">Gramatura</th>
                <th className="p-5 text-center">Tipo de Venda</th>
                <th className="p-5 text-right">Valor Unitário</th>
                <th className="p-5 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2EADE]">
              {carregandoDados ? (
                <tr>
                  <td colSpan={5} className="p-10 text-center text-sm text-[#8C7A6B]">
                    <span className="inline-flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin text-[#D99B26]" />
                      Carregando produtos do banco...
                    </span>
                  </td>
                </tr>
              ) : produtos.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-10 text-center text-sm text-[#8C7A6B]">
                    Nenhum produto cadastrado até o momento. Utilize o formulário acima para começar.
                  </td>
                </tr>
              ) : (
                produtos.map((p) => (
                  <tr key={p.id} className="hover:bg-[#FAF6F0]/60 transition">
                    <td className="p-5 font-bold text-[#2C1E16] flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFF8E8] text-[#B97F12]">
                        <Package className="w-4 h-4" />
                      </div>
                      <span>{p.nome}</span>
                    </td>
                    <td className="p-5 text-center">
                      <span className="px-3 py-1 bg-[#FFF8E8] text-[#B97F12] font-bold rounded-lg text-xs border border-[#F0DDB0]">
                        {p.gramatura}
                      </span>
                    </td>
                    <td className="p-5 text-center text-xs font-medium text-[#7A6858]">
                      {p.tipoUnidade === "kg" ? "Vendido por Quilo (Kg)" : `Fardo (${p.unidadesPorFardo || 20} pcts)`}
                    </td>
                    <td className="p-5 text-right font-extrabold text-[#2C1E16] tabular-nums">
                      {p.precoUnitario.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                      <span className="text-xs font-normal text-[#8C7A6B] ml-1">
                        /{p.tipoUnidade === "kg" ? "kg" : "fardo"}
                      </span>
                    </td>
                    <td className="p-5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => iniciarEdicao(p)}
                          aria-label={`Editar ${p.nome}`}
                          className="p-2 rounded-xl text-[#7A6858] hover:text-[#2C1E16] hover:bg-[#FFF8E8] transition"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          disabled={excluindoId === p.id}
                          onClick={() => handleExcluir(p)}
                          aria-label={`Excluir ${p.nome}`}
                          className="p-2 rounded-xl text-[#E53935] hover:bg-red-50 transition disabled:opacity-50"
                        >
                          {excluindoId === p.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
