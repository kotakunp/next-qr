import { NextResponse, userAgent } from "next/server";
import type { NextRequest } from "next/server";

const appStoreUrl = process.env.APP_STORE_URL;
const playStoreUrl = process.env.PLAY_STORE_URL;
const fallbackUrl = process.env.FALLBACK_URL;

export function proxy(request: NextRequest) {
  const { os } = userAgent(request);
  const osName = os.name?.toLowerCase();

  if (osName === "ios" && appStoreUrl) {
    return NextResponse.redirect(appStoreUrl);
  }

  if (osName === "android" && playStoreUrl) {
    return NextResponse.redirect(playStoreUrl);
  }

  if (fallbackUrl && request.nextUrl.searchParams.get("fallback") === "1") {
    return NextResponse.redirect(fallbackUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/",
};
