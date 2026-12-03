"use client";

import { FormEvent, useState } from "react";
import { UserPlus, Mail, User, Briefcase, AlertCircle, CheckCircle2, Loader2 } from "lucide-react";

export default function InviteUserForm() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [cargo, setCargo] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  const cadastrar = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMensagem("");
    setErro("");
    setCarregando(true);

    try {
      const response = await fetch("/api/usuarios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome, email, cargo }),
      });
      const result: unknown = await response.json();

      if (!response.ok) {
        const message =
          typeof result === "object" && result !== null && "error" in result
            ? String(result.error)
            : "Não foi possível enviar o convite.";
        setErro(message);
        return;
      }

      setMensagem(`Convite enviado com sucesso para ${email}. A pessoa receberá um link para criar a senha.`);
      setNome("");
      setEmail("");
      setCargo("");
    } catch (requestError) {
      console.error("Falha ao enviar convite:", requestError);
      setErro("Não foi possível conectar ao servidor. Tente novamente.");
    } finally {
      setCarregando(false);
    }
  };

  return (
    <form onSubmit={cadastrar} className="space-y-5">
      <div>
        <label 
          htmlFor="nome-completo"
          className="block text-xs font-bold uppercase tracking-wider text-[#5C4938] mb-2"
        >
          Nome completo
        </label>
        <div className="relative">
          <User className="w-4 h-4 text-[#9E8B7A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="nome-completo"
            required
            maxLength={100}
            value={nome}
            onChange={(event) => setNome(event.target.value)}
            className="w-full rounded-xl border border-[#DFD3C3] bg-[#FDFBF7] pl-10 pr-4 py-3 text-sm text-[#2C1E16] placeholder:text-[#A89888] outline-none transition focus:bg-white focus:border-[#D99B26] focus:ring-4 focus:ring-[#D99B26]/15"
            placeholder="Ex: Ana Maria Souza"
          />
        </div>
      </div>

      <div>
        <label 
          htmlFor="email-corporativo"
          className="block text-xs font-bold uppercase tracking-wider text-[#5C4938] mb-2"
        >
          E-mail corporativo
        </label>
        <div className="relative">
          <Mail className="w-4 h-4 text-[#9E8B7A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="email-corporativo"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full rounded-xl border border-[#DFD3C3] bg-[#FDFBF7] pl-10 pr-4 py-3 text-sm text-[#2C1E16] placeholder:text-[#A89888] outline-none transition focus:bg-white focus:border-[#D99B26] focus:ring-4 focus:ring-[#D99B26]/15"
            placeholder="ana.souza@biscoitosrodrigo.com.br"
          />
        </div>
      </div>

      <div>
        <label 
          htmlFor="cargo-usuario"
          className="block text-xs font-bold uppercase tracking-wider text-[#5C4938] mb-2"
        >
          Cargo
        </label>
        <div className="relative">
          <Briefcase className="w-4 h-4 text-[#9E8B7A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="cargo-usuario"
            required
            maxLength={100}
            value={cargo}
            onChange={(event) => setCargo(event.target.value)}
            className="w-full rounded-xl border border-[#DFD3C3] bg-[#FDFBF7] pl-10 pr-4 py-3 text-sm text-[#2C1E16] placeholder:text-[#A89888] outline-none transition focus:bg-white focus:border-[#D99B26] focus:ring-4 focus:ring-[#D99B26]/15"
            placeholder="Ex: Gestor Logístico"
          />
        </div>
      </div>

      {mensagem && (
        <div role="status" className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs font-medium text-emerald-800">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <span>{mensagem}</span>
        </div>
      )}

      {erro && (
        <div role="alert" className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs font-medium text-red-800">
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
          <span>{erro}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={carregando}
        className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#D99B26] px-4 py-3.5 text-sm font-bold text-[#2C1E16] shadow-md shadow-[#D99B26]/20 transition-all hover:bg-[#C78B1C] hover:shadow-lg hover:shadow-[#D99B26]/25 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {carregando ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Enviando convite...</span>
          </>
        ) : (
          <>
            <UserPlus className="w-4 h-4" />
            <span>Cadastrar e enviar convite</span>
          </>
        )}
      </button>
    </form>
  );
}