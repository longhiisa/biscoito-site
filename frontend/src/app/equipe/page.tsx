"use client";

import { useMemo, useState } from "react";
import { useSistema, type Funcionario } from "@/context/SistemaContext";
import {
  Users,
  Shield,
  Briefcase,
  Phone,
  Building2,
  Search,
  UserCheck,
  Filter,
  Plus,
  Pencil,
  Trash2,
  X,
  Loader2,
  AlertCircle,
} from "lucide-react";

function obterIniciais(nome: string) {
  const partes = nome.trim().split(/\s+/);
  if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase();
  return (partes[0][0] + partes[partes.length - 1][0]).toUpperCase();
}

export default function GestaoEquipe() {
  const {
    funcionarios,
    carregandoDados,
    adicionarFuncionario,
    editarFuncionario,
    excluirFuncionario,
  } = useSistema();
  const [busca, setBusca] = useState("");
  const [departamentoFiltro, setDepartamentoFiltro] = useState("Todos");

  const [modalAberto, setModalAberto] = useState(false);
  const [editandoId, setEditandoId] = useState<string | null>(null);
  const [nome, setNome] = useState("");
  const [cargo, setCargo] = useState("");
  const [departamento, setDepartamento] = useState("");
  const [contato, setContato] = useState("");
  const [funcaoPrincipal, setFuncaoPrincipal] = useState("");
  const [salvando, setSalvando] = useState(false);
  const [excluindoId, setExcluindoId] = useState<string | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  const departamentos = useMemo(() => {
    const unicos = Array.from(new Set(funcionarios.map((f) => f.departamento).filter(Boolean)));
    return ["Todos", ...unicos];
  }, [funcionarios]);

  const funcionariosFiltrados = useMemo(() => {
    return funcionarios.filter((func) => {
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
  }, [funcionarios, departamentoFiltro, busca]);

  const abrirNovo = () => {
    setErro(null);
    setEditandoId(null);
    setNome("");
    setCargo("");
    setDepartamento("");
    setContato("");
    setFuncaoPrincipal("");
    setModalAberto(true);
  };

  const abrirEdicao = (func: Funcionario) => {
    setErro(null);
    setEditandoId(func.id);
    setNome(func.nome);
    setCargo(func.cargo);
    setDepartamento(func.departamento);
    setContato(func.contato);
    setFuncaoPrincipal(func.funcaoPrincipal);
    setModalAberto(true);
  };

  const salvarColaborador = async (e: React.FormEvent) => {
    e.preventDefault();
    setErro(null);
    setSalvando(true);

    try {
      const dados = { nome, cargo, departamento, contato, funcaoPrincipal };
      if (editandoId) {
        await editarFuncionario(editandoId, dados);
      } else {
        await adicionarFuncionario(dados);
      }
      setModalAberto(false);
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Erro ao salvar colaborador.");
    } finally {
      setSalvando(false);
    }
  };

  const handleExcluir = async (func: Funcionario) => {
    if (!window.confirm(`Deseja realmente excluir "${func.nome}" da equipe?`)) return;
    setErro(null);
    setExcluindoId(func.id);
    try {
      await excluirFuncionario(func.id);
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Erro ao excluir colaborador.");
    } finally {
      setExcluindoId(null);
    }
  };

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

          <div className="flex flex-wrap items-center gap-3 self-start md:self-center shrink-0">
            <div className="flex items-center gap-3 bg-[#FAF6F0] border border-[#EADFCB] px-5 py-3.5 rounded-2xl">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2C1E16] text-[#D99B26]">
                <UserCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#8C7A6B]">
                  Equipe Ativa
                </span>
                <span className="text-lg font-extrabold text-[#2C1E16] tabular-nums">
                  {funcionarios.length} colaboradores
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={abrirNovo}
              className="px-4.5 py-3.5 rounded-2xl bg-[#2C1E16] text-[#FAF6F0] text-xs font-bold uppercase tracking-wider hover:bg-[#3E2B20] transition shadow-md shadow-[#2C1E16]/15 flex items-center gap-2"
            >
              <Plus className="w-4 h-4 text-[#D99B26]" />
              <span>Novo Colaborador</span>
            </button>
          </div>
        </div>
      </header>

      {erro && !modalAberto && (
        <div role="alert" className="flex items-center gap-2.5 rounded-2xl border border-red-200 bg-red-50 p-4 text-xs font-medium text-[#E53935]">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{erro}</span>
        </div>
      )}

      {/* Barra de Busca e Filtros */}
      <section className="bg-white p-5 sm:p-6 rounded-3xl shadow-sm border border-[#EADFCB] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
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

      {/* Modal Novo / Editar Colaborador */}
      {modalAberto && (
        <div className="fixed inset-0 bg-[#2C1E16]/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="bg-white max-w-lg w-full p-6 sm:p-8 rounded-3xl shadow-2xl border border-[#EADFCB] space-y-6">
            <div className="flex items-start justify-between border-b border-[#F2EADE] pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#B97F12]">
                  Recursos Humanos
                </span>
                <h3 className="text-xl font-serif font-bold text-[#2C1E16] mt-1">
                  {editandoId ? "Editar Colaborador" : "Novo Colaborador"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalAberto(false)}
                className="text-[#8C7A6B] hover:text-[#2C1E16] p-1.5 rounded-xl hover:bg-[#FAF6F0] transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={salvarColaborador} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#5C4938] mb-1.5">
                  Nome
                </label>
                <input
                  type="text"
                  required
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  className="w-full rounded-xl border border-[#DFD3C3] bg-[#FDFBF7] px-3.5 py-2.5 text-sm outline-none focus:bg-white focus:border-[#D99B26]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#5C4938] mb-1.5">
                    Cargo
                  </label>
                  <input
                    type="text"
                    required
                    value={cargo}
                    onChange={(e) => setCargo(e.target.value)}
                    className="w-full rounded-xl border border-[#DFD3C3] bg-[#FDFBF7] px-3.5 py-2.5 text-sm outline-none focus:bg-white focus:border-[#D99B26]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#5C4938] mb-1.5">
                    Departamento
                  </label>
                  <input
                    type="text"
                    required
                    value={departamento}
                    onChange={(e) => setDepartamento(e.target.value)}
                    className="w-full rounded-xl border border-[#DFD3C3] bg-[#FDFBF7] px-3.5 py-2.5 text-sm outline-none focus:bg-white focus:border-[#D99B26]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#5C4938] mb-1.5">
                  Contato (Telefone / WhatsApp)
                </label>
                <input
                  type="text"
                  required
                  value={contato}
                  onChange={(e) => setContato(e.target.value)}
                  placeholder="(14) 99811-1000"
                  className="w-full rounded-xl border border-[#DFD3C3] bg-[#FDFBF7] px-3.5 py-2.5 text-sm outline-none focus:bg-white focus:border-[#D99B26]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#5C4938] mb-1.5">
                  Atribuições Principais
                </label>
                <textarea
                  required
                  rows={3}
                  value={funcaoPrincipal}
                  onChange={(e) => setFuncaoPrincipal(e.target.value)}
                  className="w-full rounded-xl border border-[#DFD3C3] bg-[#FDFBF7] px-3.5 py-2.5 text-sm outline-none focus:bg-white focus:border-[#D99B26]"
                />
              </div>

              {erro && (
                <div role="alert" className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-[#E53935]">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{erro}</span>
                </div>
              )}

              <div className="flex justify-end gap-3 pt-3 border-t border-[#F2EADE]">
                <button
                  type="button"
                  onClick={() => setModalAberto(false)}
                  className="px-4 py-2.5 rounded-xl border border-[#DFD3C3] text-sm font-bold text-[#7A6858] hover:bg-[#FAF8F5] transition"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={salvando}
                  className="px-5 py-2.5 rounded-xl bg-[#2C1E16] text-white text-sm font-bold hover:bg-[#3E2B20] transition flex items-center gap-2 disabled:opacity-60"
                >
                  {salvando && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>{editandoId ? "Salvar Alterações" : "Cadastrar"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Grade de Colaboradores */}
      {carregandoDados ? (
        <div className="bg-white p-12 rounded-3xl text-center border border-[#EADFCB] shadow-xs flex items-center justify-center gap-2 text-sm text-[#8C7A6B]">
          <Loader2 className="w-5 h-5 animate-spin text-[#D99B26]" />
          <span>Carregando equipe do banco de dados...</span>
        </div>
      ) : funcionariosFiltrados.length === 0 ? (
        <div className="bg-white p-12 rounded-3xl text-center border border-[#EADFCB] shadow-xs">
          <p className="text-sm font-bold text-[#2C1E16]">Nenhum colaborador encontrado</p>
          <p className="text-xs text-[#8C7A6B] mt-1">
            Tente ajustar os termos de busca, selecione outro departamento ou cadastre um novo colaborador.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {funcionariosFiltrados.map((func) => (
            <article
              key={func.id}
              className="group bg-white p-6 sm:p-7 rounded-3xl shadow-sm border border-[#EADFCB] flex flex-col justify-between space-y-5 relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-[#D99B26]/50"
            >
              <div
                className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-[#D99B26] to-[#B97F12]"
                aria-hidden
              />

              <div>
                <div className="flex flex-wrap justify-between items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-3 py-1 bg-[#FFF8E8] text-[#B97F12] rounded-lg border border-[#F0DDB0]">
                    <Building2 className="w-3.5 h-3.5" />
                    {func.departamento}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7A6858] bg-[#FAF6F0] px-3 py-1 rounded-lg border border-[#EFE6D5] tabular-nums">
                      <Phone className="w-3.5 h-3.5 text-[#D99B26]" />
                      {func.contato}
                    </span>
                    <button
                      type="button"
                      onClick={() => abrirEdicao(func)}
                      aria-label={`Editar ${func.nome}`}
                      className="p-1.5 rounded-lg text-[#7A6858] hover:text-[#2C1E16] hover:bg-[#FFF8E8] transition"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={excluindoId === func.id}
                      onClick={() => handleExcluir(func)}
                      aria-label={`Excluir ${func.nome}`}
                      className="p-1.5 rounded-lg text-[#E53935] hover:bg-red-50 transition disabled:opacity-50"
                    >
                      {excluindoId === func.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Trash2 className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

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
