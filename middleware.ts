import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { FEATURES } from "@/lib/features";

const PROTECTED = ["/portal", "/admin", "/teacher", "/parent", "/receipt"];

// Pages of switched-off features answer with a normal 404.
const HIDDEN: string[] = [
  ...(FEATURES.fees ? [] : ["/admin/fees", "/receipt"]),
  ...(FEATURES.attendance ? [] : ["/admin/attendance"]),
  ...(FEATURES.teachers || FEATURES.parentPortal ? [] : ["/admin/accounts"]),
  ...(FEATURES.teachers ? [] : ["/teacher"]),
  ...(FEATURES.parentPortal ? [] : ["/parent"]),
];

export async function middleware(request: NextRequest) {
  const hiddenPath = request.nextUrl.pathname;
  if (HIDDEN.some((p) => hiddenPath === p || hiddenPath.startsWith(p + "/"))) {
    return NextResponse.rewrite(new URL("/page-not-found", request.url), { status: 404 });
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // Refreshes the session cookie and tells us whether someone is signed in.
  // Reads and refreshes the session cookie without a network call (pages still verify with the server).
  const { data: auth } = await supabase.auth.getClaims();
  const user = auth?.claims ?? null;

  const path = request.nextUrl.pathname;
  const isProtected = PROTECTED.some((p) => path === p || path.startsWith(p + "/"));

  if (isProtected && !user) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.search = "";
    return NextResponse.redirect(url);
  }

  if (path === "/login" && user) {
    const url = request.nextUrl.clone();
    url.pathname = "/portal";
    return NextResponse.redirect(url);
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|images/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|js)$).*)"],
};
