"use client";

import { useSistema } from "@/context/SistemaContext";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import {
  LockKeyhole,
  ShieldCheck,
  Mail,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  Loader2,
  Truck,
  Sparkles,
  Cookie,
} from "lucide-react";
import { createClient as createSupabaseBrowserClient } from "@/lib/supabase/client";

const modoDemonstracao = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

export default function Login() {
  const { atualizarUsuario } = useSistema();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  const entrar = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErro("");
    setCarregando(true);

    let supabase: ReturnType<typeof createSupabaseBrowserClient> | null = null;
    try {
      if (modoDemonstracao) {
        await atualizarUsuario(email);
        router.replace("/painel");
        router.refresh();
        return;
      }

      supabase = createSupabaseBrowserClient();
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password: senha,
      });

      if (error) {
        setErro("E-mail ou senha inválidos.");
        return;
      }

      const usuario = await atualizarUsuario();
      if (!usuario) {
        await supabase.auth.signOut();
        setErro("Não foi possível carregar seu perfil. Peça ajuda à administração.");
        return;
      }

      router.replace("/painel");
      router.refresh();
    } catch (loginError) {
      console.error("Falha ao autenticar ou carregar o perfil:", loginError);
      if (supabase) {
        const { error: signOutError } = await supabase.auth.signOut();
        if (signOutError) {
          console.error("Não foi possível encerrar a sessão incompleta:", signOutError);
        }
      }
      if (loginError instanceof Error && loginError.message === "SUPABASE_CONFIG_MISSING") {
        setErro("Autenticação não configurada. Crie o arquivo .env.local com os dados do projeto Supabase.");
      } else if (loginError instanceof Error && loginError.message === "SUPABASE_URL_INVALID") {
        setErro("A URL do Supabase é inválida. Confira NEXT_PUBLIC_SUPABASE_URL no arquivo .env.local.");
      } else {
        setErro("A autenticação está indisponível. Verifique a configuração e tente novamente.");
      }
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-[#FAF6F0] text-[#2C1E16]">
      {/* Painel Esquerdo: Identidade Visual e Contexto Logístico */}
      <div className="hidden lg:flex lg:col-span-6 xl:col-span-7 relative flex-col justify-between bg-[#2C1E16] p-12 xl:p-16 text-[#FAF6F0] overflow-hidden">
        {/* Efeitos decorativos de fundo */}
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#D99B26]/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-24 w-[32rem] h-[32rem] rounded-full bg-[#E53935]/10 blur-3xl pointer-events-none" />
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#D99B26 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Topo / Marca */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D99B26] text-[#2C1E16] shadow-lg shadow-[#D99B26]/20">
            <Cookie className="h-6 w-6" />
          </div>
          <div>
            <span className="font-serif text-xl font-bold tracking-tight text-white block leading-none">
              Biscoitos Rodrigo
            </span>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#D99B26] font-semibold">
              Portal Operacional
            </span>
          </div>
        </div>

        {/* Conteúdo Central */}
        <div className="relative z-10 max-w-xl my-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D99B26]/30 bg-[#D99B26]/10 px-3.5 py-1.5 text-xs font-medium text-[#F3C669] mb-6">
            <Sparkles className="h-3.5 w-3.5 text-[#D99B26]" />
            <span>Gestão Inteligente de Cargas & Romaneios</span>
          </div>

          <h2 className="font-serif text-4xl xl:text-5xl font-bold leading-tight text-white">
            Controle total da expedição, do forno até a entrega.
          </h2>

          <p className="mt-5 text-base text-[#D7C8B8] leading-relaxed">
            Organize romaneios, acompanhe relatórios de carga em tempo real e otimize a operação logística da equipe com apoio de inteligência artificial.
          </p>

          {/* Cards de destaque operacionais */}
          <div className="mt-10 grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xs">
              <div className="flex items-center gap-2.5 text-[#D99B26] font-semibold text-sm">
                <Truck className="h-4 w-4" />
                <span>Romaneios Ágeis</span>
              </div>
              <p className="mt-1.5 text-xs text-[#B8A696] leading-relaxed">
                Geração estruturada de cargas, conferência de volumes e emissão rápida para motoristas.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xs">
              <div className="flex items-center gap-2.5 text-[#D99B26] font-semibold text-sm">
                <ShieldCheck className="h-4 w-4" />
                <span>Acesso Corporativo</span>
              </div>
              <p className="mt-1.5 text-xs text-[#B8A696] leading-relaxed">
                Ambiente protegido com controle de permissões gerenciado pela diretoria.
              </p>
            </div>
          </div>
        </div>

        {/* Rodapé Institucional */}
        <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-6 text-xs text-[#9E8B7A]">
          <span>© {new Date().getFullYear()} Biscoitos Rodrigo</span>
          <span>Sistema Interno de Logística</span>
        </div>
      </div>

      {/* Painel Direito: Formulário de Login */}
      <div className="lg:col-span-6 xl:col-span-5 flex flex-col justify-center items-center px-6 py-12 sm:px-12">
        <div className="w-full max-w-md">
          {/* Cabeçalho Mobile (aparece apenas quando o painel esquerdo está oculto) */}
          <div className="flex lg:hidden items-center justify-center gap-2.5 mb-8">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2C1E16] text-[#D99B26]">
              <Cookie className="h-5 w-5" />
            </div>
            <span className="font-serif text-xl font-bold text-[#2C1E16]">
              Biscoitos Rodrigo
            </span>
          </div>

          {/* Card Principal */}
          <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-xl shadow-[#2C1E16]/[0.06] border border-[#EFE6D5]">
            <div className="mb-7">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#E53935]/10 text-[#E53935] text-[11px] font-bold uppercase tracking-wider mb-3">
                <ShieldCheck className="w-3.5 h-3.5" />
                Acesso Restrito
              </div>

              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#2C1E16] tracking-tight">
                Bem-vindo de volta
              </h1>
              <p className="text-sm text-[#7A6858] mt-1.5">
                Insira suas credenciais para acessar o painel de gestão.
              </p>
            </div>

            {/* Banner Modo Demonstração */}
            {modoDemonstracao && (
              <div className="mb-6 rounded-xl border border-amber-300/80 bg-amber-50/90 p-3.5 text-xs text-amber-900 flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block">Modo de Demonstração Ativo</span>
                  <span className="text-amber-800">
                    Use qualquer login e senha não vazios para testar. Os dados não serão salvos.
                  </span>
                </div>
              </div>
            )}

            <form onSubmit={entrar} className="space-y-5">
              {/* Campo E-mail / Login */}
              <div>
                <label
                  htmlFor="login-email"
                  className="block text-xs font-bold uppercase tracking-wider text-[#5C4938] mb-2"
                >
                  {modoDemonstracao ? "Login de Acesso" : "E-mail Corporativo"}
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#9E8B7A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="login-email"
                    type={modoDemonstracao ? "text" : "email"}
                    autoComplete="username"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="w-full rounded-xl border border-[#DFD3C3] bg-[#FDFBF7] pl-10 pr-4 py-3 text-sm text-[#2C1E16] placeholder:text-[#A89888] outline-none transition focus:bg-white focus:border-[#D99B26] focus:ring-4 focus:ring-[#D99B26]/15"
                    placeholder={
                      modoDemonstracao ? "ex: operador.logistica" : "seu.nome@biscoitosrodrigo.com.br"
                    }
                  />
                </div>
              </div>

              {/* Campo Senha */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="login-senha"
                    className="block text-xs font-bold uppercase tracking-wider text-[#5C4938]"
                  >
                    Senha
                  </label>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#9E8B7A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="login-senha"
                    type={mostrarSenha ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    value={senha}
                    onChange={(event) => setSenha(event.target.value)}
                    className="w-full rounded-xl border border-[#DFD3C3] bg-[#FDFBF7] pl-10 pr-11 py-3 text-sm text-[#2C1E16] placeholder:text-[#A89888] outline-none transition focus:bg-white focus:border-[#D99B26] focus:ring-4 focus:ring-[#D99B26]/15"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setMostrarSenha(!mostrarSenha)}
                    aria-label={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#8C7A6B] hover:text-[#2C1E16] transition rounded-lg"
                  >
                    {mostrarSenha ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Alerta de Erro */}
              {erro && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs font-medium text-red-800"
                >
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <span>{erro}</span>
                </div>
              )}

              {/* Botão Submit */}
              <button
                type="submit"
                disabled={carregando}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#D99B26] px-4 py-3.5 text-sm font-bold text-[#2C1E16] shadow-md shadow-[#D99B26]/20 transition-all hover:bg-[#C78B1C] hover:shadow-lg hover:shadow-[#D99B26]/25 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {carregando ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Autenticando...</span>
                  </>
                ) : (
                  <>
                    <LockKeyhole className="w-4 h-4" />
                    <span>Entrar no Sistema</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Nota de rodapé */}
          <p className="text-xs text-center text-[#8C7A6B] mt-6">
            Não possui acesso? Solicite um convite à diretoria ou presidência.
          </p>
        </div>
      </div>
    </div>
  );
}