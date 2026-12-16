import { NextRequest, NextResponse } from "next/server";
import { getFeaturedDirectoryProperties } from "@/lib/properties-data";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q") || "";
  const limitParam = Number(req.nextUrl.searchParams.get("limit") || "24");
  const limit = Number.isFinite(limitParam)
    ? Math.max(1, Math.min(48, limitParam))
    : 24;

  const results = await getFeaturedDirectoryProperties(limit, q);
  return NextResponse.json(
    { count: results.length, properties: results },
    {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      },
    }
  );
}
