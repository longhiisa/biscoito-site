import { createServerClient } from "@supabase/ssr";
import type { CookieOptions } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getSupabaseConfig } from "@/lib/supabase/config";
import type { Database } from "@/lib/supabase/database.types";

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  if (pathname === "/") {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (process.env.NEXT_PUBLIC_DEMO_MODE === "true") {
    const isLocalHost = ["localhost", "127.0.0.1", "::1", "[::1]"].includes(
      request.nextUrl.hostname,
    );

    if (process.env.NODE_ENV === "production" || !isLocalHost) {
      return new NextResponse("O modo de demonstração só funciona localmente.", {
        status: 403,
      });
    }

    return NextResponse.next();
  }

  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
    if (pathname === "/login") return NextResponse.next();
    return new NextResponse(
      "A autenticação ainda não foi configurada. Configure as variáveis do Supabase.",
      { status: 503 },
    );
  }

  const { url, publishableKey } = getSupabaseConfig();
  let response = NextResponse.next({ request });
  const cookiesToRefresh = new Map<string, { name: string; value: string; options: CookieOptions }>();
  const headersToRefresh: Record<string, string> = {};

  const supabase = createServerClient<Database>(url, publishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach((cookie) => {
          request.cookies.set(cookie.name, cookie.value);
          cookiesToRefresh.set(cookie.name, cookie);
        });
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        );
        Object.assign(headersToRefresh, headers);
        Object.entries(headers).forEach(([name, value]) => response.headers.set(name, value));
      },
    },
  });

  const redirectWithSession = (path: string) => {
    const redirectResponse = NextResponse.redirect(new URL(path, request.url));
    cookiesToRefresh.forEach(({ name, value, options }) =>
      redirectResponse.cookies.set(name, value, options),
    );
    Object.entries(headersToRefresh).forEach(([name, value]) =>
      redirectResponse.headers.set(name, value),
    );
    return redirectResponse;
  };

  const { data: { user }, error } = await supabase.auth.getUser();
  if (error) console.error("Falha ao verificar a sessão do usuário:", error);

  const isApiRoute = pathname.startsWith("/api/");
  if (!user && !isApiRoute && pathname !== "/login" && pathname !== "/auth/callback") {
    return redirectWithSession("/login");
  }

  if (user && pathname === "/login") {
    return redirectWithSession("/painel");
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
