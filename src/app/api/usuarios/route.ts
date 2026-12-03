import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

type InvitePayload = { nome: string; email: string; cargo: string };

function isInvitePayload(value: unknown): value is InvitePayload {
  if (typeof value !== "object" || value === null) return false;
  const payload = value as Record<string, unknown>;

  return (
    typeof payload.nome === "string" &&
    typeof payload.email === "string" &&
    typeof payload.cargo === "string"
  );
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError) {
    console.error("Falha ao verificar o usuário que solicitou o convite:", authError);
    return NextResponse.json({ error: "Não foi possível verificar a sessão." }, { status: 401 });
  }
  if (!user) {
    return NextResponse.json({ error: "É necessário entrar no sistema." }, { status: 401 });
  }

  const { data: perfil, error: perfilError } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (perfilError) {
    console.error("Falha ao consultar as permissões de cadastro:", perfilError);
    return NextResponse.json({ error: "Não foi possível verificar suas permissões." }, { status: 500 });
  }
  if (perfil.role !== "admin") {
    return NextResponse.json({ error: "Somente a diretoria e a presidência podem cadastrar pessoas." }, { status: 403 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Os dados enviados são inválidos." }, { status: 400 });
  }

  if (!isInvitePayload(payload)) {
    return NextResponse.json({ error: "Preencha nome, e-mail e cargo." }, { status: 400 });
  }

  const nome = payload.nome.trim();
  const email = payload.email.trim().toLowerCase();
  const cargo = payload.cargo.trim();
  if (
    nome.length < 2 ||
    nome.length > 100 ||
    cargo.length < 2 ||
    cargo.length > 100 ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return NextResponse.json({ error: "Confira o nome, o e-mail e o cargo informados." }, { status: 400 });
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!siteUrl) {
    console.error("NEXT_PUBLIC_SITE_URL não está configurada.");
    return NextResponse.json({ error: "O endereço do sistema não está configurado." }, { status: 500 });
  }

  const { error: inviteError } = await createAdminClient().auth.admin.inviteUserByEmail(email, {
    data: { nome, cargo },
    redirectTo: new URL("/auth/callback", siteUrl).toString(),
  });

  if (inviteError) {
    console.error("Falha ao criar convite para usuário:", inviteError);
    const status = inviteError.code === "email_exists" ? 409 : 502;
    const message = status === 409
      ? "Já existe um cadastro com esse e-mail."
      : "Não foi possível enviar o convite. Verifique a configuração de e-mail.";
    return NextResponse.json({ error: message }, { status });
  }

  return NextResponse.json({ success: true }, { status: 201 });
}
