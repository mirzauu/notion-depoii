import { NextResponse } from "next/server";
import {
  getPropertyShardCount,
  getPropertyShardEntries,
  getStaticAndCityEntries,
  renderUrlSetXml,
} from "@/lib/sitemap-builder";

export const revalidate = 3600;

export async function GET(
  _req: Request,
  context: { params: Promise<{ shard: string }> }
) {
  const { shard } = await context.params;
  const match = shard.match(/^(\d+)\.xml$/);
  if (!match) {
    return new NextResponse("Not found", { status: 404 });
  }

  const shardId = Number(match[1]);
  if (shardId === 0) {
    const entries = await getStaticAndCityEntries();
    return new NextResponse(renderUrlSetXml(entries), {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  }

  const totalPropertyShards = await getPropertyShardCount();
  const propShardIdx = shardId - 1;
  if (propShardIdx < 0 || propShardIdx >= totalPropertyShards) {
    return new NextResponse("Not found", { status: 404 });
  }

  const entries = await getPropertyShardEntries(propShardIdx);
  return new NextResponse(renderUrlSetXml(entries), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
