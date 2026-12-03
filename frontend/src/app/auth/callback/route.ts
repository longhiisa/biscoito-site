import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { getSupabaseConfig } from "@/lib/supabase/config";
import type { Database } from "@/lib/supabase/database.types";

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");

  if (!code) {
    return NextResponse.redirect(new URL("/login?erro=convite", requestUrl.origin));
  }

  const cookieStore = await cookies();
  const { url, publishableKey } = getSupabaseConfig();
  const cookiesToSet = new Map<string, { name: string; value: string; options: CookieOptions }>();
  const headersToSet: Record<string, string> = {};
  const supabase = createServerClient<Database>(url, publishableKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookies, headers) {
        cookies.forEach((cookie) => cookiesToSet.set(cookie.name, cookie));
        Object.assign(headersToSet, headers);
      },
    },
  });

  const { error } = await supabase.auth.exchangeCodeForSession(code);

  const redirectWithSession = (path: string) => {
    const response = NextResponse.redirect(new URL(path, requestUrl.origin));
    cookiesToSet.forEach(({ name, value, options }) =>
      response.cookies.set(name, value, options),
    );
    Object.entries(headersToSet).forEach(([name, value]) => response.headers.set(name, value));
    return response;
  };

  if (error) {
    console.error("Não foi possível validar o convite recebido:", error);
    return redirectWithSession("/login?erro=convite");
  }

  return redirectWithSession("/conta/definir-senha");
}
