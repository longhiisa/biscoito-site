"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useSistema } from "@/context/SistemaContext";
import { createClient as createSupabaseBrowserClient } from "@/lib/supabase/client";
import { 
  KeyRound, 
  Lock, 
  Eye, 
  EyeOff, 
  ShieldCheck, 
  AlertCircle, 
  Loader2, 
  Cookie,
  CheckCircle2 
} from "lucide-react";

export default function DefinirSenha() {
  const router = useRouter();
  const { atualizarUsuario } = useSistema();
  const [senha, setSenha] = useState("");
  const [confirmacao, setConfirmacao] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [mostrarConfirmacao, setMostrarConfirmacao] = useState(false);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  const salvarSenha = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErro("");

    if (senha !== confirmacao) {
      setErro("As senhas digitadas não coincidem. Verifique e tente novamente.");
      return;
    }

    if (senha.length < 8) {
      setErro("A senha deve conter no mínimo 8 caracteres.");
      return;
    }

    setCarregando(true);
    const { error } = await createSupabaseBrowserClient().auth.updateUser({ password: senha });

    if (error) {
      console.error("Não foi possível definir a senha do usuário:", error);
      setErro("Não foi possível salvar a senha. O link pode ter expirado. Tente novamente.");
      setCarregando(false);
      return;
    }

    try {
      await atualizarUsuario();
      router.replace("/painel");
      router.refresh();
    } catch (perfilError) {
      console.error("Não foi possível carregar o perfil após definir a senha:", perfilError);
      setErro("Senha salva com sucesso, mas não foi possível carregar seu perfil. Entre novamente.");
      setCarregando(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAF6F0] px-4 py-12 text-[#2C1E16]">
      {/* Efeitos decorativos de fundo */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-[#D99B26]/10 to-transparent blur-3xl pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        {/* Logotipo Superior */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#2C1E16] text-[#D99B26] shadow-lg">
            <Cookie className="h-6 w-6" />
          </div>
          <div>
            <span className="font-serif text-xl font-bold tracking-tight block text-[#2C1E16] leading-none">
              Biscoitos Rodrigo
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#B97F12] font-bold">
              Portal Logístico
            </span>
          </div>
        </div>

        {/* Card Principal */}
        <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-xl shadow-[#2C1E16]/[0.06] border border-[#EADFCB]">
          <div className="mb-7">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#E53935]/10 text-[#E53935] text-[11px] font-bold uppercase tracking-wider mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              Convite Confirmado
            </div>

            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#2C1E16] tracking-tight">
              Crie sua senha de acesso
            </h1>
            <p className="text-sm text-[#7A6858] mt-1.5 leading-relaxed">
              Defina uma senha segura com no mínimo 8 caracteres para acessar o sistema corporativo.
            </p>
          </div>

          <form onSubmit={salvarSenha} className="space-y-5">
            {/* Campo Nova Senha */}
            <div>
              <label 
                htmlFor="nova-senha"
                className="block text-xs font-bold uppercase tracking-wider text-[#5C4938] mb-2"
              >
                Nova senha
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#9E8B7A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="nova-senha"
                  type={mostrarSenha ? "text" : "password"}
                  autoComplete="new-password"
                  minLength={8}
                  required
                  value={senha}
                  onChange={(event) => setSenha(event.target.value)}
                  className="w-full rounded-xl border border-[#DFD3C3] bg-[#FDFBF7] pl-10 pr-11 py-3 text-sm text-[#2C1E16] placeholder:text-[#A89888] outline-none transition focus:bg-white focus:border-[#D99B26] focus:ring-4 focus:ring-[#D99B26]/15"
                  placeholder="Mínimo 8 caracteres"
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

            {/* Campo Confirme a Senha */}
            <div>
              <label 
                htmlFor="confirme-senha"
                className="block text-xs font-bold uppercase tracking-wider text-[#5C4938] mb-2"
              >
                Confirme a senha
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#9E8B7A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="confirme-senha"
                  type={mostrarConfirmacao ? "text" : "password"}
                  autoComplete="new-password"
                  minLength={8}
                  required
                  value={confirmacao}
                  onChange={(event) => setConfirmacao(event.target.value)}
                  className="w-full rounded-xl border border-[#DFD3C3] bg-[#FDFBF7] pl-10 pr-11 py-3 text-sm text-[#2C1E16] placeholder:text-[#A89888] outline-none transition focus:bg-white focus:border-[#D99B26] focus:ring-4 focus:ring-[#D99B26]/15"
                  placeholder="Digite a senha novamente"
                />
                <button
                  type="button"
                  onClick={() => setMostrarConfirmacao(!mostrarConfirmacao)}
                  aria-label={mostrarConfirmacao ? "Ocultar confirmação de senha" : "Mostrar confirmação de senha"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#8C7A6B] hover:text-[#2C1E16] transition rounded-lg"
                >
                  {mostrarConfirmacao ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Alerta de Erro */}
            {erro && (
              <div 
                role="alert" 
                className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs font-medium text-red-800 animate-in fade-in duration-200"
              >
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                <span>{erro}</span>
              </div>
            )}

            {/* Botão de Submissão */}
            <button
              type="submit"
              disabled={carregando}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#D99B26] px-4 py-3.5 text-sm font-bold text-[#2C1E16] shadow-md shadow-[#D99B26]/20 transition-all hover:bg-[#C78B1C] hover:shadow-lg hover:shadow-[#D99B26]/25 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {carregando ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Salvando senha...</span>
                </>
              ) : (
                <>
                  <KeyRound className="w-4 h-4" />
                  <span>Salvar senha e entrar</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Rodapé */}
        <p className="text-xs text-center text-[#8C7A6B] mt-6">
          © {new Date().getFullYear()} Biscoitos Rodrigo · Todos os direitos reservados.
        </p>
      </div>
    </div>
  );
}