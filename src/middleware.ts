import { NextResponse, type NextRequest } from "next/server";
import {
  CP_SESSION_COOKIE_NAME,
  extractIpSubnet,
  hashUserAgent,
  verifyControlPlaneCookieValue,
} from "./server/domain/security";

export const runtime = "nodejs";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/workspace/cp")) {
    const cpCookie = request.cookies.get(CP_SESSION_COOKIE_NAME)?.value;
    const secret = process.env.CP_SESSION_SECRET;
    const ownerTgId = process.env.OWNER_TELEGRAM_ID;
    if (!secret || !ownerTgId) {
      return new NextResponse(null, {
        status: 404,
        headers: {
          "X-Robots-Tag": "noindex, nofollow",
          "Cache-Control": "no-store",
        },
      });
    }
    const ipSubnet = extractIpSubnet(
      request.headers.get("x-forwarded-for") ??
        request.headers.get("x-real-ip"),
    );
    const uaHash = await hashUserAgent(request.headers.get("user-agent"));

    const check = await verifyControlPlaneCookieValue({
      cookieValue: cpCookie,
      secret,
      expectedOwnerTelegramId: ownerTgId,
      currentIpSubnet: ipSubnet,
      currentUaHash: uaHash,
    });

    if (!check.valid) {
      return new NextResponse(null, {
        status: 404,
        headers: {
          "X-Robots-Tag": "noindex, nofollow",
          "Cache-Control": "no-store",
        },
      });
    }

    const res = NextResponse.next();
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
    return res;
  }

  if (pathname.startsWith("/workspace")) {
    const sessionToken =
      request.cookies.get("mit3_session")?.value ??
      request.cookies.get("authjs.session-token")?.value;

    if (!sessionToken) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("next", pathname);
      const response = NextResponse.redirect(loginUrl);
      response.headers.set("X-Robots-Tag", "noindex, nofollow");
      response.headers.set("Cache-Control", "no-store");
      return response;
    }

    const res = NextResponse.next();
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
    return res;
  }

  if (pathname.startsWith("/r/")) {
    const res = NextResponse.next();
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
    res.headers.set("Cache-Control", "private, no-store");
    return res;
  }

  if (pathname.startsWith("/admin")) {
    const res = NextResponse.next();
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
    res.headers.set("Cache-Control", "no-store");
    return res;
  }

  if (pathname.startsWith("/api/")) {
    const res = NextResponse.next();
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
    return res;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/workspace/:path*", "/r/:path*", "/admin/:path*", "/api/:path*"],
};
