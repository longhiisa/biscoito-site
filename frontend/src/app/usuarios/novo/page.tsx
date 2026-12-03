import { Suspense } from "react";
import { redirect } from "next/navigation";
import InviteUserForm from "./InviteUserForm";
import { createClient } from "@/lib/supabase/server";
import { ShieldAlert, UserPlus } from "lucide-react";

export default function NovoUsuario() {
  return (
    <Suspense 
      fallback={
        <div className="max-w-2xl mx-auto py-12 text-center text-sm text-[#8C7A6B]">
          Carregando ambiente administrativo...
        </div>
      }
    >
      <CadastroProtegido />
    </Suspense>
  );
}

async function CadastroProtegido() {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError) {
    console.error("Falha ao verificar a sessão para cadastro de usuário:", authError);
  }
  if (!user) redirect("/login");

  const { data: perfil, error: perfilError } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (perfilError) {
    console.error("Falha ao verificar a permissão de cadastro:", perfilError);
    redirect("/painel");
  }
  if (perfil?.role !== "admin") redirect("/painel");

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-12">
      <header className="bg-white p-8 rounded-3xl shadow-xl shadow-[#2C1E16]/[0.04] border border-[#EADFCB]">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#E53935]/10 text-[#E53935] text-[11px] font-bold uppercase tracking-wider mb-3">
          <ShieldAlert className="w-3.5 h-3.5" />
          Acesso Administrativo
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#2C1E16] tracking-tight">
          Cadastrar Nova Pessoa
        </h1>
        <p className="text-sm text-[#7A6858] mt-1.5">
          O convite será enviado por e-mail com segurança. A pessoa criará a própria senha através do link recebido.
        </p>
      </header>

      <section className="bg-white p-8 sm:p-10 rounded-3xl shadow-xl shadow-[#2C1E16]/[0.04] border border-[#EADFCB]">
        <div className="flex items-center gap-3 border-b border-[#F2EADE] pb-5 mb-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D99B26]/10 text-[#B97F12]">
            <UserPlus className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-[#2C1E16]">Dados do Novo Colaborador</h2>
            <p className="text-xs text-[#8C7A6B]">Preencha as informações para o envio do convite</p>
          </div>
        </div>

        <InviteUserForm />
      </section>
    </div>
  );
}