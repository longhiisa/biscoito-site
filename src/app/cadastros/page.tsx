"use client";

import { useState } from "react";
import { useSistema } from "@/context/SistemaContext";
import { 
  Package, 
  Plus, 
  Sparkles, 
  Tag, 
  Scale, 
  DollarSign, 
  CheckCircle2, 
  Layers 
} from "lucide-react";

export default function Cadastros() {
  const { produtos, adicionarProduto } = useSistema();
  const [nome, setNome] = useState("");
  const [gramatura, setGramatura] = useState("100g");
  const [tipoUnidade, setTipoUnidade] = useState<"fardos" | "kg">("fardos");
  const [unidades, setUnidades] = useState(20);
  const [precoUnitario, setPrecoUnitario] = useState(68.0);
  const [sucesso, setSucesso] = useState(false);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome.trim()) return;

    adicionarProduto(
      nome, 
      tipoUnidade === "kg" ? "Kg" : gramatura, 
      tipoUnidade, 
      unidades, 
      precoUnitario
    );

    setNome("");
    setSucesso(true);
    setTimeout(() => setSucesso(false), 3500);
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
                Cadastre e gerencie sabores, gramaturas, tipos de embalagem (fardos ou quilos) e preços unitários oficiais da linha de produção.
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Formulário de Cadastro */}
      <section className="bg-white p-6 sm:p-8 rounded-3xl shadow-xl shadow-[#2C1E16]/[0.04] border border-[#EADFCB] space-y-6">
        <div className="border-b border-[#F2EADE] pb-5">
          <h2 className="text-base font-bold text-[#2C1E16] flex items-center gap-2">
            <Tag className="w-4 h-4 text-[#D99B26]" />
            <span>Cadastrar Novo Produto</span>
          </h2>
          <p className="text-xs text-[#8C7A6B] mt-0.5">Preencha os campos abaixo para disponibilizar o item nas rotas e romaneios.</p>
        </div>

        <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-4">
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
              className="w-full py-3.5 bg-[#2C1E16] text-[#FAF6F0] font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-[#3E2B20] transition-all duration-300 flex items-center justify-center gap-2 shadow-md shadow-[#2C1E16]/15 active:scale-[0.99]"
            >
              <Plus className="w-4 h-4 text-[#D99B26]" />
              <span>Salvar</span>
            </button>
          </div>
        </form>

        {sucesso && (
          <div role="status" className="flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs font-medium text-emerald-800 animate-in fade-in duration-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Produto cadastrado com sucesso e adicionado ao catálogo!</span>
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
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2EADE]">
              {produtos.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-10 text-center text-sm text-[#8C7A6B]">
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